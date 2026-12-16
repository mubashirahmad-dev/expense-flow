'use client';

import { useMemo } from 'react';

import { BarChart } from '@tremor/react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';

import { formatCurrency } from 'lib/formatter';

export default function SubscriptionTimelineChart() {
	const { data, loading } = useOverview()!;
	const { user } = useUser();

	const { currency, locale } = user ?? {};

	// Sum subscription price by date
	const chartData = useMemo(() => {
		if (!data || !data.subscriptions) return [];

		const dateMap: Record<string, number> = {};
		data.subscriptions.forEach((sub) => {
			const amount = parseFloat(sub.price) || 0;
			dateMap[sub.date] = (dateMap[sub.date] || 0) + amount;
		});

		const allDates = Object.keys(dateMap).sort();
		return allDates.map((date) => ({
			date,
			total: dateMap[date],
		}));
	}, [data]);

	if (loading) {
		return <ChartLoader className="h-[340px]" type="bar" />;
	}

	if (!chartData.length) {
		return <p className="flex h-80 items-center justify-center text-sm">No data</p>;
	}

	return (
		<BarChart
			className="h-96"
			data={chartData}
			index="date"
			categories={['total']}
			colors={['cyan']}
			valueFormatter={(value) => formatCurrency({ value, currency, locale })}
			yAxisWidth={48}
			showLegend={false}
			showGridLines
		/>
	);
}
