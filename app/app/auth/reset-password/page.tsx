'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useEffect, useState } from 'react';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { ArrowLeft, Lock } from 'lucide-react';

import Footer from 'components/footer';
import CircleLoader from 'components/loader/circle';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'components/ui/card';
import { Input } from 'components/ui/input';

import { BASE_URL } from 'lib/urls';

export default function ResetPassword() {
	const [newPassword, setNewPassword] = useState('');
	const [message, setMessage] = useState('');
	const [loading, setLoading] = useState(false);
	const router = useRouter();
	const supabase = createClientComponentClient();

	useEffect(() => {
		async function restoreSession() {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			if (!session) {
				const hash = window.location.hash.substring(1);
				const params = new URLSearchParams(hash);
				const access_token = params.get('access_token');
				const refresh_token = params.get('refresh_token');
				if (access_token && refresh_token) {
					const { error } = await supabase.auth.setSession({ access_token, refresh_token });
					if (error) {
						console.error('Error setting session:', error);
						setMessage(error.message);
					}
				}
			}
		}
		restoreSession();
	}, [supabase.auth]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		const { error } = await supabase.auth.updateUser({ password: newPassword });
		if (error) {
			setLoading(false);
			setMessage(error.message);
		} else {
			setLoading(false);
			setMessage('Password updated successfully. Redirecting to sign in...');
			setTimeout(() => router.push('/app/signin'), 2000);
		}
	};

	return (
		<main className="min-h-screen bg-gradient-to-br from-[#0078A8] via-[#f5f9ff] to-[#3CAF7C]">
			<div className="container mx-auto flex flex-col items-center justify-center min-h-screen px-4 py-4">
				<div className="w-full max-w-md">
					<div className="mb-8">
						<Button
							asChild
							variant="outline"
							className="bg-white/90 backdrop-blur-sm hover:bg-white/70 transition-colors shadow-sm"
						>
							<Link href={`${BASE_URL}/app/signin`} className="inline-flex items-center text-sm text-gray-700">
								<ArrowLeft className="mr-2 h-4 w-4" />
								Back to Sign In
							</Link>
						</Button>
					</div>

					<Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl">
						<CardHeader className="space-y-1 flex flex-col items-center">
							<Link href={BASE_URL} className="flex flex-col items-center mb-4">
								<Image src="/icons/logo.png" width={70} height={30} alt="Expense Flow logo" />
								<span className="mt-2 font-bold text-2xl bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
									Expense Flow
								</span>
							</Link>
							<CardTitle className="text-2xl font-bold text-center">Reset Password</CardTitle>
							<CardDescription className="text-center">
								Enter your new password below to update your account
							</CardDescription>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSubmit} className="space-y-4">
								<div className="space-y-2">
									<div className="relative">
										<Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
										<Input
											type="password"
											placeholder="Enter your new password"
											value={newPassword}
											onChange={(e) => setNewPassword(e.target.value)}
											required
											className="pl-10 py-6 bg-white border-gray-300 focus:border-[#0078A8] focus:ring-[#0078A8]"
										/>
									</div>
								</div>
								<Button
									type="submit"
									disabled={loading}
									className="w-full py-6 bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white transition-all shadow-md"
								>
									{loading ? <CircleLoader /> : 'Update Password'}
								</Button>
							</form>

							{message && (
								<div className="mt-4 p-4 border rounded-md bg-green-50 border-green-200 text-green-700">{message}</div>
							)}

							<div className="mt-6 text-center">
								<div className="flex items-center justify-center space-x-2">
									<div className="bg-[#0078A8]/10 p-2 rounded-full">
										<Lock className="h-4 w-4 text-[#0078A8]" />
									</div>
									<span className="text-xs text-gray-600">Secured with AES-256-GCM Encryption</span>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
			<Footer />
		</main>
	);
}
