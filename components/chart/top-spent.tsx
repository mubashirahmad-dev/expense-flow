'use client';

import Link from 'next/link';

import { useMemo } from 'react';

import { useCategories } from 'hooks/use-categories';
import { ArrowUpCircle } from 'lucide-react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'components/ui/card';

import { extractTopExpenseCategories } from 'lib/extractor';
import { formatCurrency } from 'lib/formatter';

export default function TopSpentExpenses() {
	const { user } = useUser();
	const { currency, locale } = user ?? {};
	const { data, loading } = useOverview()!;
	const chartData = useMemo(() => extractTopExpenseCategories(data.expenses), [data.expenses]);
	const { categories, loading: loadingCategories } = useCategories('EXPENSES');

	const customColors = [
		'from-[#0078A8] to-[#3CAF7C]', // Primary gradient
		'from-[#0078A8] to-[#0078A8]/70', // Blue variations
		'from-[#3CAF7C] to-[#3CAF7C]/70', // Green variations
		'from-[#0078A8]/90 to-[#3CAF7C]/90', // Lighter gradient
		'from-[#00689A] to-[#309A6A]', // Darker gradient for hover
	];

	const getCategoryIcon = useMemo(() => {
		const categoryEmojiMap: any = {};
		if (categories && categories.length) {
			categories.forEach((category) => {
				categoryEmojiMap[category.name] = category.emoji || '💼';
			});
		}

		return (categoryName: any) => {
			return categoryEmojiMap[categoryName] || '💼';
		};
	}, [categories]);

	const enhancedChartData = useMemo(() => {
		return chartData
			.map((item, index) => ({
				...item,
				icon: getCategoryIcon(item.name),
				color: customColors[index % customColors.length],
			}))
			.slice(0, 5);
	}, [chartData, getCategoryIcon]);

	if (loading) {
		return (
			<Card className="shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
				<CardHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 pb-2">
					<CardTitle className="text-xl font-bold text-gray-900">Top Expenses</CardTitle>
				</CardHeader>
				<CardContent className="p-6">
					<ChartLoader className="h-[340px]" type="barlist" />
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
							<CardTitle className="text-xl font-bold text-gray-900">Top Expenses</CardTitle>
							<CardDescription className="text-gray-600">Your highest spending categories this period</CardDescription>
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
							<p className="text-lg font-medium text-gray-600">No expense data available</p>
							<p className="text-sm text-gray-500 mt-1">Add expenses to see your top spending categories</p>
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
						<CardTitle className="text-xl font-bold text-gray-900">Top Expenses</CardTitle>
						<CardDescription className="text-gray-600">Your highest spending categories this period</CardDescription>
					</div>
					<div className="bg-[#3CAF7C]/10 p-2 rounded-full">
						<ArrowUpCircle className="h-5 w-5 text-[#3CAF7C]" />
					</div>
				</div>
			</CardHeader>
			<CardContent className="p-4 flex-grow">
				{enhancedChartData.map((item, index) => (
					<div key={index} className="mb-4">
						<div className="flex justify-between items-center mb-1">
							<div className="flex items-center">
								<span className="mr-2 text-lg">{item.icon}</span>
								<span className="font-medium text-gray-700">{item.name}</span>
							</div>
							<span className="font-semibold text-gray-900">
								{formatCurrency({ value: item.value, currency, locale })}
							</span>
						</div>
						<div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
							<div
								className={`h-full bg-gradient-to-r ${item.color}`}
								style={{ width: `${(item.value / enhancedChartData[0].value) * 100}%` }}
							></div>
						</div>
					</div>
				))}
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
