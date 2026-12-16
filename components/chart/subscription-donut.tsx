'use client';

import Link from 'next/link';

import { useMemo } from 'react';

import { ArrowUpCircle } from 'lucide-react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'components/ui/card';

import { extractSubscriptions } from 'lib/extractor';
import { formatCurrency } from 'lib/formatter';

import { colors } from './colors';
import RadialBarChart, { SubscriptionData } from './radical-bar';

export default function SubscriptionRadialReport() {
	const { user } = useUser();
	const { data, loading } = useOverview()!;
	const { currency, locale } = user ?? {};

	const chartData: SubscriptionData[] = useMemo(
		() => extractSubscriptions(data?.subscriptions || []),
		[data?.subscriptions]
	);

	if (loading) {
		return (
			<Card className="shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
				<CardHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 pb-2">
					<CardTitle className="text-xl font-bold text-gray-900">Subscription Expenses</CardTitle>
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
							<CardTitle className="text-xl font-bold text-gray-900">Subscription Expenses</CardTitle>
							<CardDescription className="text-gray-600">Overview of your subscriptions</CardDescription>
						</div>
						<div className="bg-[#3CAF7C]/10 p-2 rounded-full">
							<ArrowUpCircle className="h-5 w-5 text-[#3CAF7C]" />
						</div>
					</div>
				</CardHeader>
				<CardContent className="p-6">
					<div className="flex h-64 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 p-4">
						<div className="text-center">
							<p className="text-2xl mb-2">📊</p>
							<p className="text-lg font-medium text-gray-600">No data</p>
							<p className="text-sm text-gray-500 mt-1">Add subscriptions to see spending distribution</p>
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
						<CardTitle className="text-xl font-bold text-gray-900">Subscription Expenses</CardTitle>
						<CardDescription className="text-gray-600">Overview of your subscriptions</CardDescription>
					</div>
					<div className="bg-[#3CAF7C]/10 p-2 rounded-full">
						<ArrowUpCircle className="h-5 w-5 text-[#3CAF7C]" />
					</div>
				</div>
			</CardHeader>
			<CardContent className="p-4 flex-grow">
				<RadialBarChart
					data={chartData}
					size={240}
					barThickness={20}
					gap={8}
					colors={colors}
					currency={currency || 'USD'}
					locale={locale || 'en-US'}
				/>
			</CardContent>
			<CardFooter className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 py-3 flex justify-between">
				<span className="text-xs text-gray-500">Based on your subscriptions</span>
				<Link href="/app/subscriptions">
					<Button variant="ghost" className="text-xs h-7 text-[#0078A8] hover:text-[#00689A] hover:bg-[#0078A8]/10">
						View All Subscriptions
					</Button>
				</Link>
			</CardFooter>
		</Card>
	);
}
