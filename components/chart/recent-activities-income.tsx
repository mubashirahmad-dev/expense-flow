'use client';

import Link from 'next/link';

import { useMemo } from 'react';

import { ArrowDownCircle } from 'lucide-react';

import { useOverview } from 'components/context/overview-provider';
import { columns } from 'components/recent-activities/columns';
import { DataTable } from 'components/recent-activities/data-table';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'components/ui/card';

import { extractRecentData } from 'lib/extractor';

const initialData = {
	no: '',
	category: '',
	amount: '',
	name: '',
};

export default function RecentActivitiesTable() {
	const { data, loading } = useOverview()!;

	const recentData = useMemo(
		() => extractRecentData(data.expenses, data.subscriptions, data.investments, data.income).slice(0, 5),
		[data]
	);

	if (loading) {
		return (
			<Card className="shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
				<CardHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 pb-3">
					<div className="flex items-center justify-between">
						<div>
							<CardTitle className="text-xl font-bold text-gray-900">Recent Income</CardTitle>
							<CardDescription className="text-gray-600">Your latest income transactions</CardDescription>
						</div>
						<div className="bg-[#3CAF7C]/10 p-2 rounded-full">
							<ArrowDownCircle className="h-5 w-5 text-[#3CAF7C]" />
						</div>
					</div>
				</CardHeader>
				<CardContent className="p-6">
					<div className="h-64 w-full animate-pulse rounded-xl bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 p-4">
						<div className="h-full w-full rounded-lg bg-gray-200/50"></div>
					</div>
				</CardContent>
			</Card>
		);
	}

	if (!recentData.length) {
		return (
			<Card className="shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
				<CardHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 pb-3">
					<div className="flex items-center justify-between">
						<div>
							<CardTitle className="text-xl font-bold text-gray-900">Recent Income</CardTitle>
							<CardDescription className="text-gray-600">Your latest income transactions</CardDescription>
						</div>
						<div className="bg-[#3CAF7C]/10 p-2 rounded-full">
							<ArrowDownCircle className="h-5 w-5 text-[#3CAF7C]" />
						</div>
					</div>
				</CardHeader>
				<CardContent className="p-6">
					<div className="flex flex-col h-64 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 p-6">
						<ArrowDownCircle className="h-12 w-12 text-[#3CAF7C]/50 mb-4" />
						<p className="text-lg font-medium text-gray-700 mb-2">No income transactions yet</p>
						<p className="text-gray-600 text-center mb-4">Track your income to better manage your finances</p>
					</div>
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="flex flex-col shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
			<CardHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 pb-3">
				<div className="flex items-center justify-between">
					<div>
						<CardTitle className="text-xl font-bold text-gray-900">Recent Income</CardTitle>
						<CardDescription className="text-gray-600">Your latest income transactions</CardDescription>
					</div>
					<div className="bg-[#3CAF7C]/10 p-2 rounded-full">
						<ArrowDownCircle className="h-5 w-5 text-[#3CAF7C]" />
					</div>
				</div>
			</CardHeader>
			<CardContent className="p-4 flex-grow">
				<div className="rounded-lg overflow-hidden border border-gray-100">
					<DataTable
						columns={columns}
						data={recentData.map((datum, index) => ({
							no: `${index + 1}.`,
							category: datum.category,
							amount: datum.price,
							name: datum.name,
							date: datum.date || 'N/A',
							type: 'income',
						}))}
					/>
				</div>
			</CardContent>
			<CardFooter className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 py-3 flex justify-between">
				<span className="text-xs text-gray-500">Showing {recentData.length} income transactions</span>
				<Link href="/app/income">
					<Button variant="ghost" className="text-xs h-7 text-[#0078A8] hover:text-[#00689A] hover:bg-[#0078A8]/10">
						View All Income
					</Button>
				</Link>
			</CardFooter>
		</Card>
	);
}
