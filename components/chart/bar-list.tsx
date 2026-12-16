'use client';

import { useMemo } from 'react';

import { BarList } from '@tremor/react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';

import { extractTopExpenseCategories } from 'lib/extractor';
import { formatCurrency } from 'lib/formatter';

export default function TopSpentExpenses() {
	const { user } = useUser();
	const { currency, locale } = user ?? {};
	const { data, loading } = useOverview()!;
	const chartData = useMemo(() => extractTopExpenseCategories(data.expenses), [data.expenses]);

	if (loading) {
		return <ChartLoader className="h-[340px]" type="barlist" />;
	}

	if (!chartData.length) {
		return (
			<div className="flex h-64 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 p-4">
				<p className="text-lg font-medium text-gray-600">No data</p>
			</div>
		);
	}

	return (
		<BarList
			data={chartData}
			valueFormatter={(value: any) => {
				return formatCurrency({ value, currency, locale });
			}}
			showAnimation={false}
			className="mt-2 "
			color="blue"
		/>
	);
}
