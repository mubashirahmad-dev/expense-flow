import Image from 'next/image';
import Link from 'next/link';

import { ArrowLeft } from 'lucide-react';
import { Shield } from 'lucide-react';

import Footer from 'components/footer';
import { Button } from 'components/ui/button';

import { BASE_URL } from 'lib/urls';

import SignInForm from './form';

export default function SignIn() {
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
							<Link href={BASE_URL} className="inline-flex items-center text-sm text-gray-700">
								<ArrowLeft className="mr-2 h-4 w-4" />
								Back to Home
							</Link>
						</Button>
					</div>

					<div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-xl pl-8 pr-8 pt-4 pb-4 border border-gray-200">
						<Link href={BASE_URL} className="flex flex-col items-center mb-2">
							<Image src="/icons/logo.png" width={70} height={30} alt="Expense Flow logo" />
							<span className="mt-2 font-bold text-2xl bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
								Expense Flow
							</span>
						</Link>

						<div className="flex items-center justify-center mb-2">
							<div className="bg-[#0078A8]/10 p-2 rounded-full mr-3">
								<Shield className="h-5 w-5 text-[#0078A8]" />
							</div>
							<span className="text-sm font-semibold text-gray-700">Secured with AES-256-GCM Encryption</span>
						</div>

						<h1 className="text-2xl font-bold text-center text-gray-800 mb-2">Welcome Back</h1>
						<p className="mb-6 text-center text-gray-600">Sign in to continue your financial journey</p>

						<SignInForm />

						<div className="mt-6 text-center">
							<p className="text-sm text-gray-600">
								{`Don't have an account?`}{' '}
								<Link href="/app/signup" className="font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
									Sign up now
								</Link>
							</p>
							<Link
								href="/forgot-password"
								className="mt-2 inline-block text-sm font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors"
							>
								Forgot your password?
							</Link>
						</div>
					</div>
				</div>
			</div>
			<Footer />
		</main>
	);
}
