import Image from 'next/image';
import Link from 'next/link';

import { ArrowLeft, Search } from 'lucide-react';

import { Button } from 'components/ui/button';

export default function NotFound() {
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

				<div className="bg-[#3CAF7C]/10 p-4 rounded-full inline-block mb-6">
					<Search className="h-12 w-12 text-[#3CAF7C]" />
				</div>

				<h1 className="text-3xl font-bold mb-4 text-gray-800">
					Page{' '}
					<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">Not Found</span>
				</h1>

				<p className="text-gray-600 mb-2">{`We couldn't find the page you were looking for.`}</p>
				<p className="text-gray-600 mb-8">The page might have been removed, renamed, or is temporarily unavailable.</p>

				<Button
					asChild
					className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white shadow-lg px-6 py-3"
				>
					<Link href="/">
						<ArrowLeft className="mr-2 h-5 w-5" />
						Back to Home
					</Link>
				</Button>
			</div>
		</div>
	);
}
