'use client';

import React, { lazy } from 'react';

const CategoryExpensesDonut = lazy(() => import('components/chart/category-expenses-donut'));
const TopSpentExpenses = lazy(() => import('components/chart/top-spent'));
const SubscriptionExpenses = lazy(() => import('components/chart/subscription-donut'));
const RecentActivitiesTable = lazy(() => import('components/chart/recent-activities-income'));

export default function Charts() {
	return (
		<div className="m-1 sm:m-4">
			<h1 className="flex justify-center items-center mb-4 font-bold text-2xl bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
				Analytics
			</h1>

			<div className="grid gap-6 md:grid-cols-2 sm:mb-10">
				<TopSpentExpenses />

				<RecentActivitiesTable />

				<CategoryExpensesDonut />

				<SubscriptionExpenses />
			</div>
		</div>
	);
}
