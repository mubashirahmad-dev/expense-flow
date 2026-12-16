'use client';

import { useMemo } from 'react';

import { LineChart } from '@tremor/react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';

import { formatCurrency } from 'lib/formatter';

export default function InvestmentsGrowthChart() {
	const { data, loading } = useOverview()!;
	const { user } = useUser();

	const { currency, locale } = user ?? {};

	// Aggregate total investment by date
	const chartData = useMemo(() => {
		if (!data || !data.investments) return [];

		const dateMap: Record<string, number> = {};

		data.investments.forEach((inv) => {
			const amount = parseFloat(inv.price) || 0;
			dateMap[inv.date] = (dateMap[inv.date] || 0) + amount;
		});

		const allDates = Object.keys(dateMap).sort();
		return allDates.map((date) => ({
			date,
			total: dateMap[date],
		}));
	}, [data]);

	if (loading) {
		return <ChartLoader className="h-[340px]" type="line" />;
	}

	if (!chartData.length) {
		return <p className="flex h-80 items-center justify-center text-sm">No data</p>;
	}

	return (
		<LineChart
			className="h-96"
			data={chartData}
			index="date"
			categories={['total']}
			colors={['emerald']}
			valueFormatter={(value) => formatCurrency({ value, currency, locale })}
			yAxisWidth={48}
			showLegend={false}
			showGridLines
		/>
	);
}
