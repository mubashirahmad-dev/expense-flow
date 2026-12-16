import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { createServerActionClient } from '@supabase/auth-helpers-nextjs';
import { addYears } from 'date-fns';
import PlanExpiredEmail from 'emails/plan-expired';
import UsageExceededEmail from 'emails/usage-limit-exceeded';

import messages, { emails } from 'constants/messages';
import { basicPlan, premiumPlan } from 'constants/usage';

import resend from './email';
import prisma from './prisma';

interface User {
	id: string;
	email: string;
	billing_start_date: string;
	plan_status: 'basic' | 'premium';
	usage: number;
	order_status: 'paid' | 'unpaid';
	basic_usage_limit_email: boolean;
	premium_usage_limit_email: boolean;
	premium_plan_expired_email: boolean;
}

const hasPremiumPlanExpired = (billingCycleData: string) => {
	const todayDate = new Date();
	const endDateForBilling = addYears(new Date(billingCycleData), 1);
	return todayDate > endDateForBilling;
};

const getUserUsageLimit = (user: User) => {
	const { billing_start_date, plan_status, usage, order_status } = user;

	const isBasicUsageExceeded = plan_status === 'basic' && usage + 1 > basicPlan.limit;
	const isPremium = plan_status === 'premium' && order_status === 'paid';
	const isPremiumUsageExceeded = isPremium && usage + 1 > premiumPlan.limit;
	const isPremiumPlanExpired = isPremium && hasPremiumPlanExpired(billing_start_date);

	return { isBasicUsageExceeded, isPremiumUsageExceeded, isPremiumPlanExpired };
};

// Create a function to retrieve user data from the database
const getUser: {
	(email: string): Promise<User | null>;
	hasLoggedFetch?: boolean;
} = async (email: string): Promise<User | null> => {
	try {
		if (process.env.NODE_ENV === 'development' && !getUser.hasLoggedFetch) {
			console.log('Fetching user from database:', email);
			getUser.hasLoggedFetch = true;
		}
		const user = (await prisma.users.findFirst({ where: { email } })) as User;
		return user || null;
	} catch (error) {
		console.error('Database error:', error);
		return null;
	}
};

(getUser as any).hasLoggedFetch = false;

export const checkAuth = async (callback: Function, isGetMethod = true) => {
	const cookieStore = cookies();
	const supabase = createServerActionClient({ cookies: () => cookieStore });

	const {
		data: { session },
	} = await supabase.auth.getSession();

	if (session && session.user && session.user.email) {
		const user = await getUser(session.user.email);

		if (!user) {
			console.log('User not found in database:', session.user.email);
			return NextResponse.json({ message: messages.account.doesntexist }, { status: 404 });
		}

		const { basic_usage_limit_email, premium_usage_limit_email, premium_plan_expired_email } = user;
		const { isBasicUsageExceeded, isPremiumUsageExceeded, isPremiumPlanExpired } = getUserUsageLimit(user);

		// Function to send emails and update user data
		const handleUsageLimits = async () => {
			if (isBasicUsageExceeded && !isGetMethod && user && !basic_usage_limit_email) {
				try {
					await resend.emails.send({
						from: emails.from,
						subject: emails.usageLimit.basic.subject,
						to: user.email,
						react: UsageExceededEmail({ maxUsageLimit: basicPlan.limit }),
					});
					await prisma.users.update({ where: { id: user.id }, data: { basic_usage_limit_email: true } });
				} catch (error) {
					console.error('Failed to send basic usage limit email:', error);
				}
				return NextResponse.json({ message: emails.usageLimit.basic.message }, { status: 403 });
			}

			if (isPremiumPlanExpired && !isGetMethod && user && !premium_plan_expired_email) {
				try {
					await resend.emails.send({
						from: emails.from,
						subject: emails.usageLimit.premiumExpired.subject,
						to: user.email,
						react: PlanExpiredEmail({ plan: 'Premium Plan' }),
					});
					await prisma.users.update({ where: { id: user.id }, data: { premium_plan_expired_email: true } });
				} catch (error) {
					console.error('Failed to send premium plan expired email:', error);
				}
				return NextResponse.json({ message: emails.usageLimit.premiumExpired.message }, { status: 403 });
			}

			if (isPremiumUsageExceeded && !isGetMethod && user && !premium_usage_limit_email) {
				try {
					await resend.emails.send({
						from: emails.from,
						subject: emails.usageLimit.premium.subject,
						to: user.email,
						react: UsageExceededEmail({ maxUsageLimit: premiumPlan.limit }),
					});
					await prisma.users.update({ where: { id: user.id }, data: { premium_usage_limit_email: true } });
				} catch (error) {
					console.error('Failed to send premium usage limit email:', error);
				}
				return NextResponse.json({ message: emails.usageLimit.premium.message }, { status: 403 });
			}
		};

		// Now we use the async function
		const limitError = await handleUsageLimits();
		if (limitError) {
			return limitError;
		}

		return callback(session.user);
	} else {
		console.log('Unauthorized access attempt');
		return NextResponse.json({ message: messages.account.unauthorized }, { status: 401 });
	}
};
