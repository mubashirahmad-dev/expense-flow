import Image from 'next/image';
import Link from 'next/link';

import { ArrowLeft, Shield } from 'lucide-react';

import Footer from 'components/footer';
import { Button } from 'components/ui/button';

import { BASE_URL } from 'lib/urls';

import SignUpForm from './form';

export default function SignUp() {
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
							<span className="text-sm font-semibold text-gray-700">Military-Grade Encryption Protection</span>
						</div>

						<h1 className="text-2xl font-bold text-center text-gray-800 mb-2">Create Your Account</h1>
						<p className="mb-6 text-center text-gray-600">
							Start your financial journey today. No credit card required.
						</p>

						<SignUpForm />

						<div className="mt-6 text-center">
							<p className="text-sm text-gray-600">
								Already have an account?{' '}
								<Link href="/app/signin" className="font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
									Sign in
								</Link>
							</p>
							<p className="mt-4 text-xs text-gray-500">
								By signing up, you agree to our Terms of Service and Privacy Policy
							</p>
						</div>
					</div>
				</div>
			</div>
			<Footer />
		</main>
	);
}
