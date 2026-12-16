'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useEffect, useRef, useState } from 'react';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs/dist';
import { Lock, Mail } from 'lucide-react';

import useGoogleSignIn from 'components/hook/google-signin';
import CircleLoader from 'components/loader/circle';
import { Button } from 'components/ui/button';
import { Input } from 'components/ui/input';

import { apiUrls } from 'lib/apiUrls';

import url from 'constants/url';

export default function SignInForm() {
	const initialState = { loading: false, email: '', password: '', success: false, error: '' };

	const router = useRouter();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [state, setState] = useState(initialState);
	const inputElement = useRef<HTMLInputElement>(null);
	const supabase = createClientComponentClient();
	const handleSignInWithGoogle = useGoogleSignIn();

	useEffect(() => {
		inputElement.current?.focus();

		async function getUser() {
			const { data } = await supabase.auth.getUser();
			const { user } = data;
			if (user) {
				router.push(url.app.overview);
			}
		}

		getUser();
	}, [router, supabase.auth]);

	const handleSignIn = async (e: React.FormEvent) => {
		setState((prev) => ({ ...prev, loading: true, error: '', success: false }));
		e.preventDefault();

		try {
			const res = await fetch(apiUrls.auth.signin, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				credentials: 'include',
				body: JSON.stringify({ email, password }),
			});

			if (!res.ok) {
				const data = await res.json();
				throw new Error(data.message || 'Something went wrong');
			}

			setState((prev) => ({
				...prev,
				success: true,
				loading: false,
				email: '',
				password: '',
			}));

			router.push(url.app.overview);
		} catch (error: any) {
			setState((prev) => ({ ...prev, error: error.message, loading: false }));
		}
	};

	return (
		<form onSubmit={handleSignIn} className="space-y-4">
			<div className="space-y-2">
				<label className="text-sm font-medium text-gray-700">Email Address</label>
				<div className="relative">
					<Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
					<Input
						type="email"
						autoFocus
						inputMode="email"
						autoComplete="email"
						placeholder="tim@expense-flow.com"
						required
						className="pl-10 py-6 bg-white border-gray-300 focus:border-[#0078A8] focus:ring-[#0078A8]"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						ref={inputElement}
					/>
				</div>
			</div>

			<div className="space-y-2">
				<label className="text-sm font-medium text-gray-700">Password</label>
				<div className="relative">
					<Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
					<Input
						type="password"
						autoComplete="current-password"
						placeholder="Your password"
						required
						className="pl-10 py-6 bg-white border-gray-300 focus:border-[#0078A8] focus:ring-[#0078A8]"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
				</div>
			</div>

			<div className="flex justify-end">
				<Link
					href={url.app.forgotPassword}
					className="text-sm font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors"
				>
					Forgot password?
				</Link>
			</div>

			<Button
				type="submit"
				disabled={state.loading}
				className="w-full py-6 bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white transition-all shadow-md"
			>
				{state.loading ? <CircleLoader /> : 'Sign In'}
			</Button>

			<div className="relative flex items-center py-2">
				<div className="flex-grow border-t border-gray-300"></div>
				<span className="flex-shrink mx-4 text-gray-600 text-sm">Or</span>
				<div className="flex-grow border-t border-gray-300"></div>
			</div>

			<Button
				type="button"
				onClick={handleSignInWithGoogle}
				disabled={state.loading}
				variant="outline"
				className="w-full flex items-center justify-center gap-2 py-6 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 transition-all"
			>
				<Image src="/icons/google.svg" alt="Google" width={20} height={20} />
				<span>Continue with Google</span>
			</Button>

			<div
				className={`flex items-center justify-center ${
					(state.success && !state.error) || (!state.success && state.error) ? '' : 'invisible'
				}`}
			>
				{state.success && !state.error ? (
					<p className="text-green-600 text-sm font-medium">Sign in successful. Redirecting...</p>
				) : null}
				{!state.success && state.error ? <p className="text-red-500 text-sm font-medium">{state.error}</p> : null}
			</div>
		</form>
	);
}
