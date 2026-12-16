'use client';

import { useRouter } from 'next/navigation';

import { FC } from 'react';

import { ArrowRight, PieChart } from 'lucide-react';

import { Button } from 'components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card';

import { reports } from './report-lists';

const Reports: FC = () => {
	const router = useRouter();

	const handleRunReport = (route: string) => {
		router.push(route);
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-[#0078A8]/5 via-[#f5f9ff] to-[#3CAF7C]/5 py-8 px-4">
			<div className="container mx-auto">
				<div className="flex items-center justify-center mb-4">
					<PieChart className="text-[#0078A8] h-6 w-6 mr-2" />
					<span className="text-sm font-bold bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent uppercase tracking-wider">
						Powerful Analytics
					</span>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
					{reports.map((report) => (
						<Card
							key={report.id}
							className="transition-all duration-300 hover:shadow-xl hover:transform hover:scale-[1.02] border-0 shadow-lg"
						>
							<CardHeader>
								<div className="mb-4 bg-gradient-to-br from-[#0078A8]/10 to-[#3CAF7C]/10 p-4 rounded-full inline-block">
									{report.icon}
								</div>
								<CardTitle className="text-xl font-bold text-gray-800">{report.title}</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-gray-600 mb-6">{report.description}</p>
								{report.ready ? (
									<>
										<Button
											onClick={() => handleRunReport(report.route)}
											className="w-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white transition-all shadow-md"
										>
											Run Report
											<ArrowRight className="ml-2 h-5 w-5" />
										</Button>
									</>
								) : (
									<Button
										disabled
										className="w-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white transition-all shadow-md"
									>
										Report Coming Soon
										<ArrowRight className="ml-2 h-5 w-5" />
									</Button>
								)}
							</CardContent>
						</Card>
					))}
				</div>

				<div className="mt-16 bg-white rounded-xl shadow-xl p-8 max-w-4xl mx-auto">
					<h2 className="text-2xl font-bold mb-4">
						<span className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
							Custom Reports
						</span>
					</h2>
					<p className="text-gray-600 mb-6">
						{`Need a specific report that isn't listed? Our Premium plan allows you to create
						custom reports tailored to your unique financial needs.`}
					</p>
					<Button
						onClick={() => router.push('/app/settings/subscription')}
						variant="outline"
						className="border-2 border-[#0078A8] text-[#0078A8] hover:bg-[#0078A8]/10"
					>
						Upgrade to Premium
					</Button>
				</div>
			</div>
		</div>
	);
};

export default Reports;
