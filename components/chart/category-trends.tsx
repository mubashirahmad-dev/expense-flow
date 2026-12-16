'use client';

import { useMemo } from 'react';

import { LineChart } from '@tremor/react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';

import { formatCurrency } from 'lib/formatter';

export default function CategoryTrendsChart() {
	const { data, loading } = useOverview()!;
	const { user } = useUser();

	const { currency, locale } = user ?? {};

	/**
	 * We'll gather categories and build a data structure like:
	 * [
	 *   { date: '2025-01-01', travel: 200, grocery: 100, ... },
	 *   { date: '2025-01-02', travel: 50,  grocery: 70,  ... },
	 *   ...
	 * ]
	 */
	const chartData = useMemo(() => {
		if (!data || !data.expenses) return [];

		// Extract all unique categories
		const allCategories = Array.from(new Set(data.expenses.map((e) => e.category)));

		// Build a map of date -> { category -> total }
		const dateMap: Record<string, Record<string, number>> = {};

		data.expenses.forEach((expense) => {
			const amount = parseFloat(expense.price) || 0;
			const date = expense.date;
			const cat = expense.category;

			if (!dateMap[date]) {
				dateMap[date] = {};
			}
			dateMap[date][cat] = (dateMap[date][cat] || 0) + amount;
		});

		// Convert to an array for the chart
		const dates = Object.keys(dateMap).sort();
		const finalData = dates.map((date) => {
			const row: any = { date };
			allCategories.forEach((cat) => {
				row[cat] = dateMap[date][cat] || 0;
			});
			return row;
		});

		return finalData;
	}, [data]);

	// Also store the category list for the chart
	const categories = useMemo(() => {
		if (!data || !data.expenses) return [];
		return Array.from(new Set(data.expenses.map((e) => e.category)));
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
			categories={categories}
			colors={['blue', 'green', 'red', 'orange', 'purple', 'cyan', 'amber']}
			valueFormatter={(value) => formatCurrency({ value, currency, locale })}
			yAxisWidth={48}
			showLegend
			showGridLines
		/>
	);
}
