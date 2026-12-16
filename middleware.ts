import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';

export async function middleware(req: NextRequest) {
	const res = NextResponse.next();
	const url = req.nextUrl;
	const supabase = createMiddlewareClient({ req, res });
	const { data } = await supabase.auth.getSession();
	const { session } = data;

	if (url.pathname === '/' && url.searchParams.has('code')) {
		return NextResponse.redirect(new URL('/api/auth/session-redirect', req.url));
	}

	if (url.pathname === '/app/auth/reset-password') {
		return res;
	}

	if (url.pathname.startsWith('/app')) {
		if (
			!session &&
			url.pathname !== '/app/signin' &&
			url.pathname !== '/app/signup' &&
			url.pathname !== '/app/auth/forget-password'
		) {
			if (url.pathname !== '/app/auth/reset-password') {
				url.pathname = '/app/auth/reset-password';
				return NextResponse.redirect(url);
			} else {
				url.pathname = '/app/signin';
				return NextResponse.redirect(url);
			}
		}

		if ((url.pathname === '/app/signin' || url.pathname === '/app/signup') && session) {
			url.pathname = '/app';
			return NextResponse.redirect(url);
		}

		if (
			url.pathname !== '/app/signin' &&
			url.pathname !== '/app/signup' &&
			url.pathname !== '/app/auth/reset-password' &&
			url.pathname !== '/app/auth/forget-password' &&
			!url.pathname.startsWith('/app/api')
		) {
			const dashboardPath = `/app/dashboard${url.pathname.replace('/app', '')}`;
			return NextResponse.rewrite(new URL(dashboardPath, req.url));
		}
	}

	return res;
}

export const config = {
	matcher: ['/((?!api/|_next/|_proxy/|_static|_vercel|favicon.ico|sitemap.xml).*)'],
};
