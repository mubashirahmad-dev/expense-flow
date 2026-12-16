'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useEffect } from 'react';

import { AlertTriangle, ArrowLeft } from 'lucide-react';

import { Button } from 'components/ui/button';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
	useEffect(() => {
		// Log the error to an error reporting service
		console.error(error);
	}, [error]);

	return (
		<div className="min-h-screen bg-gradient-to-br from-[#0078A8] via-[#f5f9ff] to-[#3CAF7C] flex flex-col items-center justify-center p-4">
			<div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full text-center">
				<div className="flex justify-center mb-6">
					<Link href="/" className="flex items-center space-x-2">
						<Image src="/icons/logo.png" width={70} height={30} alt="Expense Flow logo" />
						<span className="font-bold text-xl bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
							Expense Flow
						</span>
					</Link>
				</div>

				<div className="bg-[#0078A8]/10 p-4 rounded-full inline-block mb-6">
					<AlertTriangle className="h-12 w-12 text-[#0078A8]" />
				</div>

				<h1 className="text-3xl font-bold mb-4 text-gray-800">
					Something Went{' '}
					<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">Wrong</span>
				</h1>

				<p className="text-gray-600 mb-8">
					{`We're sorry, but we encountered an unexpected error while processing your request.`}
				</p>

				<div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
					<Button className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white shadow-lg px-6 py-3 w-full sm:w-auto">
						<Link href="/app">Try Again</Link>
					</Button>

					<Button
						asChild
						variant="outline"
						className="border-2 border-[#0078A8] text-[#0078A8] hover:bg-[#0078A8]/10 px-6 py-3 w-full sm:w-auto"
					>
						<Link href="/app">
							<ArrowLeft className="mr-2 h-5 w-5" />
							Back to Home
						</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
