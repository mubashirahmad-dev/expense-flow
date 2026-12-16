// 'use client';
// import { useMemo } from 'react';
// import { BarChart } from '@tremor/react';
// import { useUser } from 'components/context/auth-provider';
// import { useOverview } from 'components/context/overview-provider';
// import ChartLoader from 'components/loader/chart';
// import { formatCurrency } from 'lib/formatter';
// export default function BudgetVsActualChart() {
// 	const { data, loading } = useOverview()!;
// 	const { currency, locale } = useUser();
// 	const chartData = useMemo(() => {
// 		// You need data.budgets => [{ category: string, amount: number }, ...]
// 		// This snippet is hypothetical.
// 		if (!data || !data.expenses || !data.budgets) return [];
// 		// Sum actual expenses by category
// 		const actualByCategory: Record<string, number> = {};
// 		data.expenses.forEach((expense) => {
// 			const amount = parseFloat(expense.price) || 0;
// 			actualByCategory[expense.category] = (actualByCategory[expense.category] || 0) + amount;
// 		});
// 		// Combine with budgets
// 		return data.budgets.map((b: any) => ({
// 			category: b.category,
// 			Budget: b.amount,
// 			Actual: actualByCategory[b.category] || 0,
// 		}));
// 	}, [data]);
// 	if (loading) {
// 		return <ChartLoader className="h-[340px]" type="bar" />;
// 	}
// 	if (!chartData.length) {
// 		return <p className="flex h-80 items-center justify-center text-sm">No data</p>;
// 	}
// 	return (
// 		<BarChart
// 			className="h-96"
// 			data={chartData}
// 			index="category"
// 			categories={['Budget', 'Actual']}
// 			colors={['blue', 'red']}
// 			valueFormatter={(value) => formatCurrency({ value, currency, locale })}
// 			yAxisWidth={48}
// 			showLegend
// 			showGridLines
// 		/>
// 	);
// }
import React from 'react';

function BudgetActual() {
	return <div>Budget Report</div>;
}

export default BudgetActual;
