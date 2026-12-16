'use client';

import { useCallback, useMemo } from 'react';

import { BarChart } from '@tremor/react';

import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import ChartLoader from 'components/loader/chart';

import { extractChartAxis, extractExpenses, extractExpensesCategory } from 'lib/extractor';
import { formatCurrency } from 'lib/formatter';

interface ChartDataPointBase {
	date: string;
}

interface ChartDataPointCategory {
	[category: string]: number;
}

type ChartDataPoint = ChartDataPointBase & ChartDataPointCategory;

interface CustomTooltipProps {
	payload?: any[];
	active?: boolean;
	currency: string;
	locale: string;
}

const CustomTooltip = ({ payload, active, currency, locale }: CustomTooltipProps) => {
	if (!active || !payload) return null;

	return (
		<div className="w-56 rounded-tremor-default text-tremor-default bg-tremor-background p-2 shadow-tremor-dropdown border border-tremor-border">
			{payload.map((category: any, idx: number) => (
				<div className={`flex items-center justify-between`} key={idx}>
					<div className="flex items-center">
						<span className={`bg-${category.color}-500 p-0.5 rounded-full inline-block w-2 h-2`}></span>
						<span className="text-black ml-2 capitalize ">{category.dataKey}</span>
					</div>
					<span className="text-black flex ml-2">{formatCurrency({ value: category.value, currency, locale })}</span>
				</div>
			))}
		</div>
	);
};

export default function ExpenseChart() {
	const { user } = useUser();

	const { currency, locale } = user ?? {};

	const { data, loading } = useOverview()!;

	const chartData: ChartDataPoint[] = useMemo(() => {
		if (!data?.expenses) return [];
		const extractedData = extractExpenses(data.expenses, locale);

		return extractedData.map((item: any) => {
			if (typeof item === 'object' && item !== null) {
				const formattedItem = { ...item };
				for (const key in formattedItem) {
					if (key !== 'date' && typeof formattedItem[key] === 'number') {
						formattedItem[key] = formatCurrency({ value: formattedItem[key], currency, locale });
					}
				}
				return formattedItem;
			} else {
				throw new Error('Item is not an object');
			}
		});
	}, [data?.expenses, locale, currency]);

	const categoriesData: string[] = useMemo(
		() => (data?.expenses ? extractExpensesCategory(data.expenses) : []),
		[data?.expenses]
	);
	const [maxXAxisValue] = useMemo<any[]>(
		() => (data?.expenses ? extractChartAxis(data.expenses) : []),
		[data?.expenses]
	);

	const memoizedCustomTooltip = useCallback(
		(props: any) => {
			return <CustomTooltip {...props} currency={currency} locale={locale} />;
		},
		[currency, locale]
	);

	if (loading) {
		return <ChartLoader className="h-[340px]" type="bar" />;
	}

	if (!chartData.length) {
		return <p className="flex h-80 items-center justify-center text-sm">No data</p>;
	}

	return (
		<BarChart
			className="-mt-4 h-96"
			data={chartData}
			index="date"
			categories={categoriesData}
			// valueFormatter={(value) => {
			// 	return formatCurrency({ value, currency, locale });
			// }}
			yAxisWidth={84}
			maxValue={maxXAxisValue?.value}
			customTooltip={memoizedCustomTooltip}
			showLegend
			showGridLines
			stack
		/>
	);
}
