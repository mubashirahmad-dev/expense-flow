'use client';

import Link from 'next/link';

import { useMemo } from 'react';

import { ArrowUpCircle } from 'lucide-react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'components/ui/card';

import { formatCurrency } from 'lib/formatter';

import { colors } from './colors';
import ModernDonutChart, { ExpenseData } from './modern-donut';

export default function CategoryExpensesDonut() {
	const { data, loading } = useOverview()!;
	const { user } = useUser();
	const { currency, locale } = user ?? {};

	// Aggregate expenses by category
	const chartData: ExpenseData[] = useMemo(() => {
		if (!data || !data.expenses) return [];
		const categoryMap: Record<string, number> = {};
		data.expenses.forEach((expense) => {
			const amount = parseFloat(expense.price) || 0;
			categoryMap[expense.category] = (categoryMap[expense.category] || 0) + amount;
		});
		return Object.entries(categoryMap).map(([category, total]) => ({
			name: category,
			value: total,
		}));
	}, [data]);

	if (loading) {
		return (
			<Card className="shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
				<CardHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 pb-2">
					<CardTitle className="text-xl font-bold text-gray-900">Category Expenses</CardTitle>
				</CardHeader>
				<CardContent className="p-6">
					<ChartLoader className="h-[340px]" type="donut" />
				</CardContent>
			</Card>
		);
	}

	if (!chartData.length) {
		return (
			<Card className="shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
				<CardHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 pb-2">
					<div className="flex items-center justify-between">
						<div>
							<CardTitle className="text-xl font-bold text-gray-900">Category Expenses</CardTitle>
							<CardDescription className="text-gray-600">Distribution of expenses by category</CardDescription>
						</div>
						<div className="bg-[#3CAF7C]/10 p-2 rounded-full">
							<ArrowUpCircle className="h-5 w-5 text-[#3CAF7C]" />
						</div>
					</div>
				</CardHeader>
				<CardContent className="p-6">
					<div className="flex h-64 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 p-4">
						<div className="text-center">
							<p className="text-2xl mb-2">💸</p>
							<p className="text-lg font-medium text-gray-600">No data</p>
							<p className="text-sm text-gray-500 mt-1">Add expenses to see category distribution</p>
						</div>
					</div>
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="flex flex-col shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
			<CardHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 pb-2">
				<div className="flex items-center justify-between">
					<div>
						<CardTitle className="text-xl font-bold text-gray-900">Category Expenses</CardTitle>
						<CardDescription className="text-gray-600">Distribution of expenses by category</CardDescription>
					</div>
					<div className="bg-[#3CAF7C]/10 p-2 rounded-full">
						<ArrowUpCircle className="h-5 w-5 text-[#3CAF7C]" />
					</div>
				</div>
			</CardHeader>
			<CardContent className="p-4 flex-grow">
				<ModernDonutChart
					data={chartData}
					size={240}
					strokeWidth={20}
					colors={colors}
					currency={currency || 'USD'}
					locale={locale || 'en-US'}
				/>
			</CardContent>
			<CardFooter className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 py-3 flex justify-between">
				<span className="text-xs text-gray-500">Based on your expenses this period</span>
				<Link href="/app/expenses">
					<Button variant="ghost" className="text-xs h-7 text-[#0078A8] hover:text-[#00689A] hover:bg-[#0078A8]/10">
						View All Expenses
					</Button>
				</Link>
			</CardFooter>
		</Card>
	);
}
