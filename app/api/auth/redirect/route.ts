import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { createServerActionClient } from '@supabase/auth-helpers-nextjs';

import { Database } from 'lib/database.types';
import prisma from 'lib/prisma';

export async function GET(request: Request) {
	const requestUrl = new URL(request.url);
	const code = requestUrl.searchParams.get('code');
	const supabase = createServerActionClient<Database>({ cookies });
	const appUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://expense-flow-delta.vercel.app/app/';

	if (code) {
		await supabase.auth.exchangeCodeForSession(code);
	}

	const {
		data: { session },
	} = await supabase.auth.getSession();

	if (session) {
		const { id, email } = session.user;

		const existingUser = await prisma.users.findUnique({ where: { id } });
		if (!existingUser) {
			await prisma.users.create({
				data: {
					id,
					email: email || '',
				},
			});
		}
	} else {
		console.error('No session found after OAuth flow.');
	}

	return NextResponse.redirect(new URL('', appUrl));
}
