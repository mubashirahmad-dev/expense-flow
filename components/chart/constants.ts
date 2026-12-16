import React from 'react';

import { LineChart, PieChart, Wallet } from 'lucide-react';

const BarListReport = React.lazy(() => import('../chart/bar-list'));
const BarReport = React.lazy(() => import('../chart/bar'));
const BudgetVsActualReport = React.lazy(() => import('../chart/budget-actual'));
const CategoryTrendsReport = React.lazy(() => import('../chart/category-trends'));
const CategoryExpensesReport = React.lazy(() => import('../chart/category-expenses-donut'));
const DonutReport = React.lazy(() => import('./subscription-donut'));
const IncomeExpensesOverTimeReport = React.lazy(() => import('../chart/income-expenses-over-time'));
const InvestmentsGrowthReport = React.lazy(() => import('../chart/investments-growth'));
const NetFlowReport = React.lazy(() => import('../chart/net-flow'));
const SubscriptionTimelineReport = React.lazy(() => import('../chart/subscription-timeline'));

export const reports = [
	{
		id: 1,
		name: 'Bar List',
		icon: Wallet,
	},
	{
		id: 2,
		name: 'Expense Bars',
		icon: Wallet,
	},
	{
		id: 3,
		name: 'Budget vs Actual',
		icon: Wallet,
	},
	{
		id: 4,
		name: 'Category Expenses',
		icon: PieChart,
	},
	{
		id: 5,
		name: 'Category Trends',
		icon: PieChart,
	},
	{
		id: 6,
		name: 'Do nut Chart',
		icon: LineChart,
	},
	{
		id: 7,
		name: 'Income vs Expenses Over Time',
		icon: LineChart,
	},
	{
		id: 8,
		name: 'Investments Growth',
		icon: LineChart,
	},
	{
		id: 9,
		name: 'Net Flow',
		icon: LineChart,
	},
	{
		id: 10,
		name: 'Subscription Timeline',
		icon: LineChart,
	},
];

export const reportComponents = {
	1: BarListReport,
	2: BarReport,
	3: BudgetVsActualReport,
	4: CategoryExpensesReport,
	5: CategoryTrendsReport,
	6: DonutReport,
	7: IncomeExpensesOverTimeReport,
	8: InvestmentsGrowthReport,
	9: NetFlowReport,
	10: SubscriptionTimelineReport,
};
