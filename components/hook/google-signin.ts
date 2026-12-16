'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

export default function useGoogleSignIn() {
	const supabase = createClientComponentClient();

	const handleSignInWithGoogle = async () => {
		// Construct the redirect URL properly
		const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://expense-flow-delta.vercel.app/';
		const redirectUrl = `${baseUrl}api/auth/redirect`;

		const response = await supabase.auth.signInWithOAuth({
			provider: 'google',
			options: {
				redirectTo: redirectUrl,
			},
		});

		if (response.error) {
			console.error('Error signing in with Google:', response.error.message);
		}
	};

	return handleSignInWithGoogle;
}
