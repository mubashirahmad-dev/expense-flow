import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { createServerActionClient } from '@supabase/auth-helpers-nextjs';

import { Database } from 'lib/database.types';

export async function GET(request: Request) {
	const requestUrl = new URL(request.url);
	const code = requestUrl.searchParams.get('code');
	const supabase = createServerActionClient<Database>({ cookies });

	if (code) {
		await supabase.auth.exchangeCodeForSession(code);
	}

	const {
		data: { session },
	} = await supabase.auth.getSession();

	const appUrl = process.env.NEXT_PUBLIC_SITE_URL || '/app/';
	return NextResponse.redirect(new URL('', appUrl));
}
