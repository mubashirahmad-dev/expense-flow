'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useState } from 'react';

import { ArrowLeft, Lock, Mail } from 'lucide-react';

import Footer from 'components/footer';
import CircleLoader from 'components/loader/circle';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'components/ui/card';
import { Input } from 'components/ui/input';

import { apiUrls } from 'lib/apiUrls';
import { BASE_URL } from 'lib/urls';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [message, setMessage] = useState('');
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		const res = await fetch(apiUrls.auth['forget-password'], {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email }),
		});
		const result = await res.json();
		setLoading(false);
		setMessage(result.message);
	};

	return (
		<main className="min-h-screen bg-gradient-to-br from-[#0078A8] via-[#f5f9ff] to-[#3CAF7C]">
			<div className="container mx-auto flex flex-col items-center justify-center min-h-screen px-4 py-4">
				<div className="w-full max-w-md">
					<div className="mb-2">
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
								{`Enter your email address and we'll send you a link to reset your password`}
							</CardDescription>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSubmit} className="space-y-4">
								<div className="space-y-2">
									<div className="relative">
										<Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
										<Input
											type="email"
											placeholder="Your email address"
											value={email}
											onChange={(e) => setEmail(e.target.value)}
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
									{loading ? <CircleLoader /> : 'Send Reset Link'}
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
