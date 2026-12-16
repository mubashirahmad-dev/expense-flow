import Image from 'next/image';
import Link from 'next/link';

import type React from 'react';

import {
	ArrowRight,
	BarChart2,
	CreditCard,
	Github,
	LineChart,
	Lock,
	PieChart,
	Shield,
	Smartphone,
	Star,
	Zap,
} from 'lucide-react';

import Footer from 'components/footer';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card';

import url from 'constants/url';

export default function Home() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-[#0078A8] via-[#f5f9ff] to-[#3CAF7C]">
			<header className="backdrop-blur-sm bg-white/90 border-b border-gray-200">
				<div className="container mx-auto flex items-center justify-between py-1 px-2">
					<Link href="/" className="flex items-center space-x-2">
						<Image src="/icons/logo.png" width={70} height={30} alt="Expense Flow logo" />
						<span className="font-bold text-xl bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent hidden md:inline">
							Expense Flow
						</span>
					</Link>
					<nav className="hidden md:flex items-center space-x-8 font-sans font-light text-xl">
						<Link href="#features" className="font-medium text-gray-700 hover:text-[#0078A8] transition-colors">
							Features
						</Link>
						<Link href="#security" className="font-medium text-gray-700 hover:text-[#0078A8] transition-colors">
							Security
						</Link>
						<Link href="#reports" className="font-medium text-gray-700 hover:text-[#0078A8] transition-colors">
							Reports
						</Link>
						<Link href="#pricing" className="font-medium text-gray-700 hover:text-[#0078A8] transition-colors">
							Pricing
						</Link>
						<Link href="#testimonials" className="font-medium text-gray-700 hover:text-[#0078A8] transition-colors">
							Testimonials
						</Link>
					</nav>
					<Button
						asChild
						className="text-white bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] transition-all shadow-md h-16 w-36 font-light text-xl"
					>
						<Link href={url.app.signin}>Sign In</Link>
					</Button>
				</div>
			</header>

			<main>
				<section className="py-24 md:py-36">
					<div className="container mx-auto text-center px-4">
						<div className="flex items-center justify-center mb-4">
							<Shield className="text-[#0078A8] h-6 w-6 mr-2" />
							<span className="text-sm font-bold bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent uppercase tracking-wider">
								Bank-Grade Security with AES-256-GCM
							</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-8">
							Master Your Finances with{' '}
							<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
								Expense Flow
							</span>
						</h1>
						<p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
							Revolutionize your personal finance management with military-grade security. Track, analyze, and optimize
							your spending with our intuitive, secure expense tracking solution.
						</p>
						<div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
							<Button
								asChild
								size="lg"
								className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white shadow-lg px-6 py-6 text-lg"
							>
								<Link href={url.app.signup}>
									Start Your Financial Journey
									<ArrowRight className="ml-2 h-5 w-5" />
								</Link>
							</Button>
							<Button
								asChild
								variant="outline"
								size="lg"
								className="border-2 border-[#0078A8] text-[#0078A8] hover:bg-[#0078A8]/10 px-6 py-6 text-lg"
							>
								<Link href="#features">Explore Features</Link>
							</Button>
						</div>
					</div>
				</section>

				<section id="security" className="py-24 bg-white">
					<div className="container mx-auto px-4">
						<div className="flex flex-col md:flex-row items-center gap-12">
							<div className="md:w-1/2">
								<div className="bg-gradient-to-br from-[#0078A8]/30 to-[#3CAF7C]/30 p-1 rounded-xl">
									<div className="bg-white rounded-lg p-8 shadow-xl">
										<Shield className="h-16 w-16 text-[#0078A8] mb-6" />
										<h2 className="text-3xl font-bold mb-6">
											Your Financial Data Deserves{' '}
											<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
												High-Grade Protection
											</span>
										</h2>
										<p className="text-lg text-gray-700 mb-6">
											{`We understand that financial information is extremely private. That's why we've implemented AES-256-GCM across all database interactions, ensuring your sensitive data remains completely
											secure.`}
										</p>
										<ul className="space-y-4">
											<li className="flex items-start">
												<div className="bg-[#0078A8]/10 p-2 rounded-full mr-4 mt-1">
													<Lock className="h-5 w-5 text-[#0078A8]" />
												</div>
												<div>
													<span className="font-semibold">End-to-End AES-256-GCM</span>
													<p className="text-gray-600">
														All data is encrypted before it reaches our database and decrypted only when you access it.
													</p>
												</div>
											</li>
											<li className="flex items-start">
												<div className="bg-[#0078A8]/10 p-2 rounded-full mr-4 mt-1">
													<Lock className="h-5 w-5 text-[#0078A8]" />
												</div>
												<div>
													<span className="font-semibold">Zero Knowledge Architecture</span>
													<p className="text-gray-600">
														Even our own staff cannot access your unencrypted financial details.
													</p>
												</div>
											</li>
											<li className="flex items-start">
												<div className="bg-[#0078A8]/10 p-2 rounded-full mr-4 mt-1">
													<Lock className="h-5 w-5 text-[#0078A8]" />
												</div>
												<div>
													<span className="font-semibold">Regular Security Audits</span>
													<p className="text-gray-600">
														Our systems undergo rigorous security testing to ensure your data remains protected.
													</p>
												</div>
											</li>
										</ul>
									</div>
								</div>
							</div>
							<div className="md:w-1/2">
								<Image
									src="/demo/marketing-assets/encryption.png"
									width={600}
									height={900}
									alt="Expense-Flow-Security-Illustration"
									className="rounded-xl shadow-2xl"
								/>
							</div>
						</div>
					</div>
				</section>

				<section id="reports" className="py-24 bg-gradient-to-br from-[#0078A8]/10 to-[#3CAF7C]/10">
					<div className="container mx-auto px-4">
						<div className="flex flex-col md:flex-row-reverse items-center gap-12">
							<div className="md:w-1/2">
								<div className="bg-white rounded-lg p-8 shadow-xl">
									<div className="flex mb-6">
										<PieChart className="h-12 w-12 text-[#3CAF7C] mr-3" />
										<BarChart2 className="h-12 w-12 text-[#0078A8] mr-3" />
										<LineChart className="h-12 w-12 text-[#3CAF7C]" />
									</div>
									<h2 className="text-3xl font-bold mb-6">
										Advanced{' '}
										<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
											Visual Reporting
										</span>{' '}
										That Makes Sense
									</h2>
									<p className="text-lg text-gray-700 mb-6">
										Transform your financial data into actionable insights with our comprehensive reporting suite.
										Visualize spending patterns, track progress toward financial goals, and identify opportunities to
										save.
									</p>
									<ul className="space-y-4">
										<li className="flex items-start">
											<div className="bg-[#3CAF7C]/10 p-2 rounded-full mr-4 mt-1">
												<PieChart className="h-5 w-5 text-[#3CAF7C]" />
											</div>
											<div>
												<span className="font-semibold">Interactive Donut Charts</span>
												<p className="text-gray-600">
													Easily visualize how your spending is distributed across different categories.
												</p>
											</div>
										</li>
										<li className="flex items-start">
											<div className="bg-[#3CAF7C]/10 p-2 rounded-full mr-4 mt-1">
												<BarChart2 className="h-5 w-5 text-[#3CAF7C]" />
											</div>
											<div>
												<span className="font-semibold">Dynamic Bar Graphs</span>
												<p className="text-gray-600">
													Track your spending patterns over time and compare month-to-month changes.
												</p>
											</div>
										</li>
										<li className="flex items-start">
											<div className="bg-[#3CAF7C]/10 p-2 rounded-full mr-4 mt-1">
												<LineChart className="h-5 w-5 text-[#3CAF7C]" />
											</div>
											<div>
												<span className="font-semibold">Trend Analysis</span>
												<p className="text-gray-600">
													Identify spending trends and predict future expenses with our intelligent analytics.
												</p>
											</div>
										</li>
									</ul>
									<Button
										asChild
										className="mt-8 bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white"
									>
										<Link href="#features">Explore All Features</Link>
									</Button>
								</div>
							</div>
							<div className="md:w-1/2">
								<div className="grid grid-cols-2 gap-4">
									<Image
										src="/demo/marketing-assets/category-expenses.png"
										width={300}
										height={250}
										alt="Expense Flow Donut Chart"
										className="rounded-lg shadow-lg transform hover:scale-[1.02] transition-all duration-300"
									/>
									<Image
										src="/demo/marketing-assets/subscription-expenses.png"
										width={300}
										height={250}
										alt="Expense Flow Line Chart"
										className="rounded-lg shadow-lg transform hover:scale-[1.02] transition-all duration-300"
									/>
									<Image
										src="/demo/marketing-assets/recent-activities.png"
										width={300}
										height={250}
										alt="Expense Flow Bar Chart"
										className="rounded-lg shadow-lg transform hover:scale-[1.02] transition-all duration-300"
									/>
									<Image
										src="/demo/marketing-assets/top-spent.png"
										width={300}
										height={250}
										alt="Expense Flow Dashboard"
										className="rounded-lg shadow-lg transform hover:scale-[1.02] transition-all duration-300"
									/>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section id="features" className="py-24 bg-white">
					<div className="container mx-auto px-4">
						<h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
							<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
								Powerful Features
							</span>{' '}
							for Your Financial Success
						</h2>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
							<FeatureCard
								icon={<Shield className="h-10 w-10 text-[#0078A8]" />}
								title="Advance Cryptographic Encryption"
								description="Military-grade encryption for all your financial data, ensuring complete privacy and security."
							/>
							<FeatureCard
								icon={<PieChart className="h-10 w-10 text-[#3CAF7C]" />}
								title="Visual Reports"
								description="Beautiful and insightful charts that help you understand and improve your financial health."
							/>
							<FeatureCard
								icon={<BarChart2 className="h-10 w-10 text-[#0078A8]" />}
								title="Smart Analytics"
								description="Gain deep insights into your spending patterns with our advanced analytics tools."
							/>
							<FeatureCard
								icon={<Smartphone className="h-10 w-10 text-[#3CAF7C]" />}
								title="Mobile-First Design"
								description="Track expenses on-the-go with our user-friendly mobile app, available for iOS and Android."
							/>
							<FeatureCard
								icon={<CreditCard className="h-10 w-10 text-[#0078A8]" />}
								title="Automated Categorization"
								description="Save time with AI-powered expense categorization that learns from your habits."
							/>
							<FeatureCard
								icon={<Zap className="h-10 w-10 text-[#3CAF7C]" />}
								title="Real-Time Sync"
								description="Access your up-to-date financial information across all your devices instantly."
							/>
						</div>
					</div>
				</section>

				<section className="py-24 bg-gradient-to-br from-[#0078A8]/10 to-[#3CAF7C]/10">
					<div className="container mx-auto px-4">
						<h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
							Visualize Your Financial{' '}
							<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
								Progress
							</span>
						</h2>
						<div className="bg-white rounded-xl shadow-2xl p-8 max-w-4xl mx-auto transform hover:scale-[1.01] transition-all duration-300">
							<div className="relative">
								<Image
									src="/demo/marketing-assets/dashboard.png"
									width={800}
									height={400}
									alt="Expense Flow Dashboard Preview"
									className="rounded-lg"
								/>
							</div>
							<div className="text-center mt-8">
								<p className="text-lg text-gray-600 max-w-2xl mx-auto">
									Our intuitive dashboard provides a clear overview of your financial health at a glance, with
									industry-leading security protecting your data.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section id="pricing" className="py-24 bg-white">
					<div className="container mx-auto px-4">
						<h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
							Simple, Transparent{' '}
							<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
								Pricing
							</span>
						</h2>
						<p className="text-lg text-gray-600 text-center mb-16 max-w-2xl mx-auto">
							Choose the perfect plan to support your financial journey, with no hidden fees or surprises.
						</p>
						<div className="flex flex-col md:flex-row justify-center items-stretch space-y-8 md:space-y-0 md:space-x-8 max-w-5xl mx-auto">
							<PricingCard
								title="Basic"
								price="$0"
								description="Start your financial management journey"
								features={[
									'Track up to 100 monthly expenses',
									'Basic expense analytics',
									'Basic visual reports',
									'AES-256-GCM security',
									'Mobile app access',
									'30-day data history',
									'Email support',
								]}
								ctaText="Get Started Free"
								ctaLink={url.app.signup}
							/>
							<PricingCard
								title="Premium"
								price="$9.99"
								period="/ month"
								description="Unlock the full potential of your finances"
								features={[
									'Unlimited expense tracking',
									'Advanced analytics and insights',
									'Complete reporting suite with all chart types',
									'Enhanced AES-256-GCM security',
									'Priority mobile app access',
									'Unlimited data history',
									'24/7 priority support',
									'Custom categories and tags',
									'Export data in multiple formats',
									'Sync with bank accounts',
								]}
								ctaText="Upgrade to Premium"
								ctaLink={url.app.signup}
								highlighted={true}
							/>
						</div>
					</div>
				</section>

				<section id="testimonials" className="py-24 bg-gradient-to-br from-[#0078A8]/10 to-[#3CAF7C]/10">
					<div className="container mx-auto px-4">
						<h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
							What Our{' '}
							<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">Users</span>{' '}
							Say
						</h2>
						<p className="text-lg text-gray-600 text-center mb-16 max-w-2xl mx-auto">
							{`Don't just take our word for it. Here's what people are saying about Expense Flow.`}
						</p>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
							<TestimonialCard
								quote="The visualization tools and reports are incredible. I finally understand where my money goes each month, and the security features give me peace of mind that my financial data is protected."
								author="Sarah J., Freelance Designer"
							/>
							<TestimonialCard
								quote="As a small business owner, keeping track of expenses was always a hassle. Expense Flow made it simple and the visual reports have helped me identify areas to cut costs. The encryption is a huge plus!"
								author="Mike R., Restaurant Owner"
							/>
							<TestimonialCard
								quote="The insights I've gained from Expense Flow charts have been eye-opening. I've cut unnecessary spending and am on track to meet my savings goals. Knowing my data is encrypted gives me total confidence."
								author="Emily T., Software Engineer"
							/>
						</div>
					</div>
				</section>

				<section className="py-24 bg-gradient-to-br from-[#0078A8] to-[#3CAF7C] text-white">
					<div className="container mx-auto text-center px-4">
						<h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Take Control of Your Finances?</h2>
						<p className="text-lg mb-4 max-w-2xl mx-auto">
							Join thousands of users who have transformed their financial lives with Expense Flow.
						</p>
						<p className="text-lg mb-10 max-w-2xl mx-auto font-semibold">
							{`Your financial data deserves the best protection. That's why we use most advanced cryptographic encryption.`}
						</p>
						<Button asChild size="lg" className="bg-white text-[#0078A8] hover:bg-gray-100 shadow-lg px-6 py-6 text-lg">
							<Link href={url.app.signup}>
								Start Your Free Trial
								<ArrowRight className="ml-2 h-5 w-5" />
							</Link>
						</Button>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
	return (
		<Card className="transition-all duration-300 hover:shadow-xl hover:transform hover:scale-[1.02] border-0 shadow-lg">
			<CardHeader>
				<div className="mb-4 bg-gradient-to-br from-[#0078A8]/10 to-[#3CAF7C]/10 p-4 rounded-full inline-block">
					{icon}
				</div>
				<CardTitle className="text-xl font-bold text-gray-800">{title}</CardTitle>
			</CardHeader>
			<CardContent>
				<p className="text-gray-600">{description}</p>
			</CardContent>
		</Card>
	);
}

function PricingCard({
	title,
	price,
	period = '',
	description,
	features,
	ctaText,
	ctaLink,
	highlighted = false,
}: {
	title: string;
	price: string;
	period?: string;
	description: string;
	features: string[];
	ctaText: string;
	ctaLink: string;
	highlighted?: boolean;
}) {
	return (
		<Card
			className={`flex flex-col flex-1 ${
				highlighted ? 'border-[#3CAF7C] shadow-xl transform scale-[1.02]' : 'border-gray-200 shadow-lg'
			} transition-all duration-300 hover:shadow-2xl hover:transform hover:scale-[1.03]`}
		>
			<CardHeader className={highlighted ? 'bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b' : ''}>
				<CardTitle className="text-2xl font-bold text-gray-800">{title}</CardTitle>
				<div className="mt-2">
					<span className="text-4xl font-bold text-gray-900">{price}</span>
					<span className="text-base font-normal text-gray-600">{period}</span>
				</div>
				<p className="text-gray-600 mt-2">{description}</p>
			</CardHeader>
			<CardContent className="flex-grow">
				<ul className="space-y-3 mt-4">
					{features.map((feature, index) => (
						<li key={index} className="flex items-center">
							<Star className={`h-5 w-5 mr-2 ${highlighted ? 'text-[#3CAF7C]' : 'text-[#0078A8]'}`} />
							<span className="text-gray-700">{feature}</span>
						</li>
					))}
				</ul>
			</CardContent>
			<div className="p-6 mt-auto">
				<Button
					asChild
					className={`w-full py-6 ${
						highlighted
							? 'bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white'
							: 'bg-white border-2 border-[#0078A8] text-[#0078A8] hover:bg-[#0078A8]/10'
					}`}
				>
					<Link href={ctaLink}>{ctaText}</Link>
				</Button>
			</div>
		</Card>
	);
}

function TestimonialCard({ quote, author }: { quote: string; author: string }) {
	return (
		<Card className="transition-all duration-300 hover:shadow-xl hover:transform hover:scale-[1.02] border-0 shadow-lg">
			<CardContent className="pt-6">
				<div className="text-[#0078A8] mb-4">
					<Star className="h-8 w-8 inline-block" />
					<Star className="h-8 w-8 inline-block" />
					<Star className="h-8 w-8 inline-block" />
					<Star className="h-8 w-8 inline-block" />
					<Star className="h-8 w-8 inline-block" />
				</div>
				<p className="text-gray-700 italic mb-6 text-lg">{`"${quote}"`}</p>
				<p className="font-semibold text-right text-gray-800">- {author}</p>
			</CardContent>
		</Card>
	);
}
