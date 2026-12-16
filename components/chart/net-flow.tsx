'use client';

import { useMemo } from 'react';

import { AreaChart } from '@tremor/react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';

import { formatCurrency } from 'lib/formatter';

export default function NetFlowChart() {
	const { data, loading } = useOverview()!;
	const { user } = useUser();

	const { currency, locale } = user ?? {};

	// Compute net flow = income - expenses for each date
	const chartData = useMemo(() => {
		if (!data || !data.income || !data.expenses) return [];

		// Aggregate income by date
		const incomeByDate: Record<string, number> = {};
		data.income.forEach((item) => {
			const amount = parseFloat(item.price) || 0;
			incomeByDate[item.date] = (incomeByDate[item.date] || 0) + amount;
		});

		// Aggregate expenses by date
		const expenseByDate: Record<string, number> = {};
		data.expenses.forEach((item) => {
			const amount = parseFloat(item.price) || 0;
			expenseByDate[item.date] = (expenseByDate[item.date] || 0) + amount;
		});

		// Combine and calculate net = income - expense
		const allDates = Array.from(new Set([...Object.keys(incomeByDate), ...Object.keys(expenseByDate)])).sort();

		return allDates.map((date) => {
			const income = incomeByDate[date] || 0;
			const expense = expenseByDate[date] || 0;
			const net = income - expense;
			return {
				date,
				net,
			};
		});
	}, [data]);

	if (loading) {
		return <ChartLoader className="h-[340px]" type="area" />;
	}

	if (!chartData.length) {
		return <p className="flex h-80 items-center justify-center text-sm">No data</p>;
	}

	return (
		<AreaChart
			className="h-96"
			data={chartData}
			index="date"
			categories={['net']}
			colors={['emerald']}
			valueFormatter={(value) => formatCurrency({ value, currency, locale })}
			yAxisWidth={48}
			showLegend={false}
			showGridLines
		/>
	);
}
