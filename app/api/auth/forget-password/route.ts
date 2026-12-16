import { NextRequest, NextResponse } from 'next/server';

import { createClient } from '@supabase/supabase-js';

import { Database } from 'lib/database.types';
import { BASE_URL, SITE_URL } from 'lib/urls';

const supabaseAdmin = createClient<Database>(
	process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
	process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
	{ auth: { persistSession: false } }
);

export async function POST(request: NextRequest) {
	try {
		const { email } = await request.json();

		const { data, error } = await supabaseAdmin.auth.resetPasswordForEmail(email, {
			redirectTo: `${SITE_URL}app/auth/reset-password`,
		});

		if (error) {
			return NextResponse.json({ message: error.message }, { status: 400 });
		}

		return NextResponse.json({ message: 'Password reset email has been sent. Please check your email inbox.' });
	} catch (error: any) {
		return NextResponse.json({ message: error.message }, { status: 500 });
	}
}
