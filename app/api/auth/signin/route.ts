import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

import { createServerActionClient } from '@supabase/auth-helpers-nextjs';
import { createClient } from '@supabase/supabase-js';

import { Database } from 'lib/database.types';
import prisma from 'lib/prisma';

const supabaseAdmin = createClient<Database>(
	process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
	process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
	{ auth: { persistSession: false } }
);

export async function POST(request: NextRequest) {
	try {
		const { email, password } = await request.json();

		const existingUser = await prisma.users.findFirst({ where: { email } });
		if (!existingUser) {
			return NextResponse.json({ message: 'Account does not exist' }, { status: 404 });
		}

		const { data, error } = await supabaseAdmin.auth.signInWithPassword({ email, password });
		if (error || !data.session) {
			return NextResponse.json({ message: error?.message || 'Invalid credentials' }, { status: 401 });
		}

		const supabase = createServerActionClient<Database>({ cookies });
		await supabase.auth.setSession({
			access_token: data.session.access_token,
			refresh_token: data.session.refresh_token,
		});

		return NextResponse.json({
			message: 'Sign in successful',
			data: data,
		});
	} catch (error: any) {
		return NextResponse.json({ message: error.message }, { status: 500 });
	}
}
