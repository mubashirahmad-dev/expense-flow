import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@supabase/supabase-js';
import SignUpEmail from 'emails/signup';

import { Database } from 'lib/database.types';
import resend from 'lib/email';
import prisma from 'lib/prisma';
import { getRedirectUrl } from 'lib/utils';

import messages, { emails } from 'constants/messages';

const supabaseAdmin = createClient<Database>(
	process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
	process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
	{ auth: { persistSession: false } }
);

export async function POST(request: NextRequest) {
	const { email, password } = await request.json();

	const existingUser = await prisma.users.findFirst({ where: { email } });
	if (existingUser) {
		return NextResponse.json({ message: messages.account.exist }, { status: 400 });
	}

	try {
		const { data, error } = await supabaseAdmin.auth.admin.createUser({
			email,
			password,
			email_confirm: true,
		});

		if (error) throw error;

		const createdUser = data.user;

		await prisma.users.create({
			data: {
				id: createdUser.id,
				email,
				currency: 'PKR',
				basic_usage_limit_email: false,
			},
		});

		await resend.emails.send({
			from: emails.from,
			subject: emails.welcome.subject,
			to: email,
			react: SignUpEmail({}),
		});

		return NextResponse.json({ message: 'User created successfully' });
	} catch (error: any) {
		console.error('Signup error:', error);
		return NextResponse.json({ message: String(error) || messages.error }, { status: 500 });
	}
}
