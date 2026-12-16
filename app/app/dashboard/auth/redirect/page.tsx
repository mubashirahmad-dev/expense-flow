'use client';

import { useRouter } from 'next/navigation';

import { useEffect, useState } from 'react';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

import Loader from 'components/loader/loader';

import { apiUrls } from 'lib/apiUrls';

export default function OAuthRedirect() {
	const [loading, setLoading] = useState(true);
	const router = useRouter();
	const supabase = createClientComponentClient();

	useEffect(() => {
		async function finalizeOAuth() {
			// Get the current session (this will trigger the token exchange)
			const {
				data: { session },
				error,
			} = await supabase.auth.getSession();
			if (error) {
				console.error('Error getting session:', error.message);
				setLoading(false);
				return;
			}

			// Once the session is available, call your backend to ensure the user record exists.
			if (session) {
				// Example: call your API endpoint that creates/verifies the user record.
				const res = await fetch(apiUrls.auth['create-user'], {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ user: session.user }),
				});
				if (!res.ok) {
					console.error('Error creating user record');
				}
			}

			// Redirect to dashboard
			router.push('/');
		}
		finalizeOAuth();
	}, [router, supabase]);

	return (
		<div className="flex flex-col items-center justify-center min-h-screen">
			<Loader />
		</div>
	);
}
