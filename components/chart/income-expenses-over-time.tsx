'use client';

import { useMemo } from 'react';

import { LineChart } from '@tremor/react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';

import { formatCurrency } from 'lib/formatter';

/**
 * Income vs. Expenses Over Time Chart
 */
export default function IncomeExpensesOverTimeChart() {
	const { data, loading } = useOverview()!;
	const { user } = useUser();

	const { currency, locale } = user ?? {};

	// Prepare chart data
	const chartData = useMemo(() => {
		if (!data || !data.income || !data.expenses) return [];

		// Aggregate income by date
		const incomeByDate: Record<string, number> = data.income.reduce((acc: any, item) => {
			const amount = parseFloat(item.price) || 0;
			acc[item.date] = (acc[item.date] || 0) + amount;
			return acc;
		}, {});

		// Aggregate expenses by date
		const expensesByDate: Record<string, number> = data.expenses.reduce((acc: any, item) => {
			const amount = parseFloat(item.price) || 0;
			acc[item.date] = (acc[item.date] || 0) + amount;
			return acc;
		}, {});

		// Merge dates from both income and expenses
		const allDates = Array.from(new Set([...Object.keys(incomeByDate), ...Object.keys(expensesByDate)]));

		// Create a combined array: [{ date, income, expense }, ...]
		const combined = allDates.map((date) => ({
			date,
			income: incomeByDate[date] || 0,
			expense: expensesByDate[date] || 0,
		}));

		// Optionally sort by date if your date strings are in a sortable format (e.g. YYYY-MM-DD).
		combined.sort((a, b) => (a.date < b.date ? -1 : 1));

		return combined;
	}, [data]);

	// Show loader while fetching
	if (loading) {
		return <ChartLoader className="h-[340px]" type="line" />;
	}

	// If no data to display
	if (!chartData.length) {
		return <p className="flex h-80 items-center justify-center text-sm">No data</p>;
	}

	// Render the line chart
	return (
		<LineChart
			className="h-96"
			data={chartData}
			index="date"
			categories={['income', 'expense']}
			colors={['blue', 'red']}
			valueFormatter={(value) => formatCurrency({ value, currency, locale })}
			yAxisWidth={48}
			showLegend
			showGridLines
		/>
	);
}
