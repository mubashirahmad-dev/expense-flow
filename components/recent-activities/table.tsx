'use client';

import { useMemo } from 'react';

import { useOverview } from 'components/context/overview-provider';
import { DataTable } from 'components/recent-activities/data-table';

import { extractRecentData } from 'lib/extractor';

import { columns } from './columns';

const initialData = {
	no: '',
	category: '',
	amount: '',
	name: '',
};

export default function RecentActivitiesTable() {
	const { data, loading } = useOverview()!;

	const recentData = useMemo(
		() => extractRecentData(data.expenses, data.subscriptions, data.investments, data.income),
		[data]
	);

	if (loading) {
		return (
			<div className="h-64 w-full animate-pulse rounded-xl bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 p-4">
				<div className="h-full w-full rounded-lg bg-gray-200/50"></div>
			</div>
		);
	}

	if (!recentData.length) {
		return (
			<div className="flex h-64 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 p-4">
				<p className="text-lg font-medium text-gray-600">No data</p>
			</div>
		);
	}

	return (
		<DataTable
			columns={columns}
			data={recentData.map((datum, index) => ({
				no: `${index + 1}.`,
				category: datum.category,
				amount: datum.price,
				name: datum.name,
			}))}
		/>
	);
}
