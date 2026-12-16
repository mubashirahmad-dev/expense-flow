import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@supabase/supabase-js';
import { addYears } from 'date-fns';
import AccountedDeleteEmail from 'emails/account-deleted';

import { checkAuth } from 'lib/auth';
import { Database } from 'lib/database.types';
import resend from 'lib/email';
import prisma from 'lib/prisma';
import redis from 'lib/redis';

import messages, { emails } from 'constants/messages';

interface User {
	id: string;
	email: string;
	currency: string;
	locale: string;
	order_status: string;
	plan_status: string;
	billing_start_date: Date | null;
	// Add other properties as needed
}

const supabaseAdmin = createClient<Database>(
	process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
	process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
	{ auth: { persistSession: false } }
);

export async function GET() {
	return await checkAuth(async (user: User) => {
		try {
			const data: User | null = (await prisma.users.findFirst({
				where: { email: user.email },
			})) as User;

			if (!data) {
				return NextResponse.json({ message: 'User not found' }, { status: 404 });
			}

			const isPremiumPlan = data.order_status === 'paid' && data.plan_status === 'premium';
			const isPremiumPlanEnded =
				isPremiumPlan && data.billing_start_date ? new Date() > addYears(data.billing_start_date, 1) : false;
			const isPremium = isPremiumPlan && !isPremiumPlanEnded;

			const userData = { ...data, isPremium, isPremiumPlanEnded };

			return NextResponse.json(userData, { status: 200 });
		} catch (error: any) {
			console.error('Error fetching user data:', error);
			return NextResponse.json(
				{ message: messages.request.failed, error: error.message || String(error) },
				{ status: 500 }
			);
		}
	});
}

export async function PATCH(request: NextRequest) {
	const { currency, locale } = await request.json();

	return await checkAuth(async (user: User) => {
		try {
			const updatedUser = await prisma.users.update({
				data: { currency, locale },
				where: { id: user.id },
			});

			return NextResponse.json({ message: 'User updated successfully' }, { status: 200 }); // Add status code
		} catch (error: any) {
			console.error('Error updating user:', error);
			return NextResponse.json(
				{ message: messages.request.failed, error: error.message || String(error) },
				{ status: 500 }
			);
		}
	});
}

export async function POST(request: NextRequest) {
	return await checkAuth(async (user: User) => {
		try {
			const { error } = await supabaseAdmin.auth.admin.deleteUser(user.id);

			if (error) {
				console.error('Supabase admin delete user error:', error);
				return NextResponse.json({ message: messages.request.failed, error: String(error) }, { status: 500 });
			}

			await prisma.users.delete({ where: { id: user.id } });

			try {
				await resend.emails.send({
					from: emails.from,
					subject: emails.account.deleted,
					to: user.email,
					react: AccountedDeleteEmail(),
				});
			} catch (error: any) {
				console.error('Resend error:', error);
			}

			return NextResponse.json({ message: 'User deleted successfully' }, { status: 200 }); // Add status code
		} catch (error: any) {
			console.error('Error deleting user:', error);
			return NextResponse.json(
				{ message: messages.request.failed, error: error.message || String(error) },
				{ status: 500 }
			);
		}
	});
}
