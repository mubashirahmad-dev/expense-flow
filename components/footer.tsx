import Image from 'next/image';
import Link from 'next/link';

import { Shield } from 'lucide-react';

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="bg-white border-t border-gray-200">
			<div className="container mx-auto px-4 py-12">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{/* Company Info */}
					<div className="md:col-span-1">
						<Link href="/" className="flex p-2 items-center space-x-2 mb-4">
							<Image src="/icons/logo.png" width={100} height={100} alt="Expense Flow logo" />
							<span className="font-bold text-lg bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
								Expense Flow
							</span>
						</Link>
						<div className="mt-4 flex items-center space-x-2">
							<Link href="/" className="text-sm p-1 font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
								Features
							</Link>
							|
							<Link href="/" className="text-sm p-1 font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
								Security
							</Link>
							|
							<Link href="/" className="text-sm p-1  font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
								Reports
							</Link>
							|
							<Link href="/" className="text-sm p-1  font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
								Pricing
							</Link>
							|
							<Link href="/" className="text-sm font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
								Testimonials
							</Link>
						</div>
					</div>
					<div>
						<h1 className="text-xl font-bold text-gray-600 mb-4">
							Revolutionize your personal finance management with secure, intuitive expense tracking.
						</h1>
						<h1 className="text-bold ">
							Expense flow ensures secure tracking with encrypted user data and authentication. It offers intuitive
							budgeting, real-time updates, category-wise breakdowns, and seamless syncing across devices for efficient
							expense management
						</h1>
						<div className="mt-4 flex items-center space-x-2">
							<a href="" className="text-sm p-2 font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
								Terms & Conditions
							</a>
							|
							<a href="" className="text-sm p-2 font-medium text-[#0078A8] hover:text-[#3CAF7C] transition-colors">
								Privacy Policy
							</a>
						</div>
					</div>
				</div>
				<div className="mt-12 pt-8 border-t border-gray-200">
					<div className="flex flex-col md:flex-row justify-between items-center">
						<p className="text-gray-600 text-sm mb-4 md:mb-0">© {currentYear} Expense Flow. All rights reserved.</p>
						<div className="flex items-center">
							<div className="flex items-center mr-4">
								<Shield className="h-4 w-4 text-[#0078A8] mr-1" />
								<span className="text-sm text-gray-600">AES-256-GCM Encryption</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
