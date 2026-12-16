'use client';

import { useMemo } from 'react';

import {
	ArrowDownRight,
	ArrowUpRight,
	Banknote,
	BarChart2,
	Briefcase,
	PiggyBank,
	PlayIcon,
	Wallet2,
} from 'lucide-react';

import CardLoader from 'components/loader/card';
import { Card } from 'components/ui/card';

import { formatCurrency, formatNumberWithCommas } from 'lib/formatter';

interface EnhancedDashboardSummaryProps {
	data: any;
	loading: any;
	currency: any;
	locale: any;
}

export default function EnhancedDashboardSummary({ data, loading, currency, locale }: EnhancedDashboardSummaryProps) {
	const summaryData = useMemo(() => {
		if (!data || loading) {
			return null;
		}

		const totalExpenses = data.expenses
			? data.expenses.reduce((acc: number, expense: any) => acc + Number(expense.price), 0)
			: 0;

		const totalExpectedExpenses = data.expenses
			? data.expenses.reduce((acc: number, expense: any) => acc + (Number(expense.expected_amount) || 0), 0)
			: 0;

		const totalIncome = data.income
			? data.income.reduce((acc: number, income: any) => acc + Number(income.price), 0)
			: 0;

		const totalExpectedIncome = data.income
			? data.income.reduce((acc: number, income: any) => acc + (Number(income.expected_amount) || 0), 0)
			: 0;

		const totalInvestments = data.investments
			? data.investments.reduce(
					(acc: number, investment: any) => acc + Number(investment.price) * (Number(investment.units) || 0),
					0
				)
			: 0;

		const totalSubscriptions = data.subscriptions
			? data.subscriptions.reduce(
					(acc: number, subscription: any) => acc + Number(subscription.price) * (subscription.paid_dates?.length || 0),
					0
				)
			: 0;

		const totalSpent = totalExpenses + totalInvestments + totalSubscriptions;
		const totalBalance = totalIncome - totalSpent;

		const expensesByCategory = data.expenses
			? data.expenses.reduce((acc: Record<string, number>, expense: any) => {
					const category = expense.category || 'Uncategorized';
					acc[category] = (acc[category] || 0) + Number(expense.price);
					return acc;
				}, {})
			: 0;

		let topExpenseCategory = 'None';
		let topExpenseAmount = 0;
		Object.entries(expensesByCategory).forEach(([category, amount]: any) => {
			if (amount > topExpenseAmount) {
				topExpenseCategory = category;
				topExpenseAmount = amount;
			}
		});

		const uniqueInvestments = new Set(data.investments.map((inv: any) => inv.name)).size;
		const avgInvestmentSize = uniqueInvestments > 0 ? totalInvestments / uniqueInvestments : 0;

		const incomeChange =
			totalExpectedIncome > 0 ? ((totalIncome - totalExpectedIncome) / totalExpectedIncome) * 100 : 0;
		const expenseChange =
			totalExpectedExpenses > 0 ? ((totalExpenses - totalExpectedExpenses) / totalExpectedExpenses) * 100 : 0;

		const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

		return {
			totalExpenses,
			totalExpectedExpenses,
			totalIncome,
			totalExpectedIncome,
			totalInvestments,
			totalSubscriptions,
			totalSpent,
			totalBalance,
			topExpenseCategory,
			topExpenseAmount,
			uniqueInvestments,
			avgInvestmentSize,
			incomeChange,
			expenseChange,
			savingsRate,
			expensesByCategory,
		};
	}, [data, loading]);

	if (loading) return <CardLoader cards={2} />;
	if (!summaryData) return null;

	return (
		<div className="space-y-6 px-1 sm:px-4">
			{/* Main summary cards */}
			<Card className="p-0 overflow-hidden shadow-md bg-white border border-gray-100">
				<div className="flex flex-col md:flex-row">
					{/* Income Section */}
					<div className="w-full md:w-1/3 p-5 relative border-b md:border-b-0 md:border-r border-gray-100">
						<div className="flex justify-between items-start">
							<h3 className="text-lg font-semibold text-gray-500">INCOME</h3>
							<Briefcase className="h-5 w-5 text-[#0078A8]" />
						</div>
						<p className="text-2xl font-bold mt-2 text-[#0078A8]">
							{formatCurrency({ value: summaryData.totalIncome, currency, locale })}
						</p>
						<div className="flex items-center mt-2 text-sm">
							{summaryData.incomeChange >= 0 ? (
								<ArrowUpRight className="h-4 w-4 mr-1 text-green-600" />
							) : (
								<ArrowDownRight className="h-4 w-4 mr-1 text-red-500" />
							)}
							<span className={summaryData.incomeChange >= 0 ? 'text-green-600' : 'text-red-500'}>
								{Math.abs(summaryData.incomeChange).toFixed(1)}% {summaryData.incomeChange >= 0 ? 'above' : 'below'}{' '}
								expected
							</span>
						</div>
					</div>

					{/* Balance Section */}
					<div className="w-full md:w-1/3 p-5 relative border-b md:border-b-0 md:border-r border-gray-100">
						<div className="flex justify-between items-start">
							<h3 className="text-lg font-semibold text-gray-500">BALANCE</h3>
							<Wallet2 className="h-5 w-5 text-[#3CAF7C]" />
						</div>
						<p
							className={`text-2xl font-bold mt-2 ${summaryData.totalBalance >= 0 ? `text-[#3CAF7C]` : `text-red-600`}`}
						>
							{formatCurrency({ value: summaryData.totalBalance, currency, locale })}
						</p>
						<div className="flex items-center mt-2 text-sm">
							<span className="text-gray-600">
								Savings rate:{' '}
								<span className={`font-medium ${summaryData.savingsRate >= 0 ? `text-[#3CAF7C]` : `text-red-600`}`}>
									{summaryData.savingsRate.toFixed(1)}%
								</span>
							</span>
						</div>
					</div>

					{/* Expenses Section */}
					<div className="w-full md:w-1/3 p-5 relative">
						<div className="flex justify-between items-start">
							<h3 className="text-lg font-semibold text-gray-500">EXPENSES</h3>
							<Banknote className="h-5 w-5 text-[#0078A8]" />
						</div>
						<p className="text-2xl font-bold mt-2 text-red-600">
							{formatCurrency({ value: summaryData.totalExpenses, currency, locale })}
						</p>
						<div className="flex items-center mt-2 text-sm">
							{summaryData.expenseChange <= 0 ? (
								<ArrowDownRight className="h-4 w-4 mr-1 text-green-600" />
							) : (
								<ArrowUpRight className="h-4 w-4 mr-1 text-red-500" />
							)}
							<span className={summaryData.expenseChange <= 0 ? 'text-green-600' : 'text-red-500'}>
								{Math.abs(summaryData.expenseChange).toFixed(1)}% {summaryData.expenseChange <= 0 ? 'below' : 'above'}{' '}
								expected
							</span>
						</div>
					</div>
				</div>
			</Card>

			{/* Secondary metrics */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{/* Investments Card */}
				<Card className="bg-white shadow-md border border-gray-100 p-5 relative">
					<div className="flex justify-between items-start">
						<h3 className="text-lg font-semibold text-gray-500">INVESTMENTS</h3>
						<PiggyBank className="h-5 w-5 text-[#3CAF7C]" />
					</div>
					<p className="text-xl font-bold mt-2 text-[#3CAF7C]">
						{formatCurrency({ value: summaryData.totalInvestments, currency, locale })}
					</p>
					<div className="mt-3 space-y-2">
						<p className="flex justify-between items-center text-sm">
							<span className="text-gray-600">Unique assets:</span>
							<span className="font-medium">{summaryData.uniqueInvestments}</span>
						</p>
						<p className="flex justify-between items-center text-sm">
							<span className="text-gray-600">Avg investment:</span>
							<span className="font-medium">
								{formatCurrency({ value: summaryData.avgInvestmentSize, currency, locale })}
							</span>
						</p>
					</div>
				</Card>

				{/* Expenses Breakdown Card */}
				<Card className="bg-white shadow-md border border-gray-100 p-5 relative">
					<div className="flex justify-between items-start">
						<h3 className="text-lg font-semibold text-gray-500">TOP EXPENSE</h3>
						<BarChart2 className="h-5 w-5 text-[#0078A8]" />
					</div>
					<p className="text-xl font-bold mt-2 text-gray-800 truncate">{summaryData.topExpenseCategory}</p>
					<div className="mt-3 space-y-2">
						<p className="flex justify-between items-center text-sm">
							<span className="text-gray-600">Amount:</span>
							<span className="font-medium text-[#0078A8]">
								{formatCurrency({ value: summaryData.topExpenseAmount, currency, locale })}
							</span>
						</p>
						<p className="flex justify-between items-center text-sm">
							<span className="text-gray-600">% of expenses:</span>
							<span className="font-medium">
								{summaryData.totalExpenses > 0
									? ((summaryData.topExpenseAmount / summaryData.totalExpenses) * 100).toFixed(1)
									: 0}
								%
							</span>
						</p>
					</div>
				</Card>

				{/* Subscriptions & Recurring Card */}
				<Card className="bg-white shadow-md border border-gray-100 p-5 relative">
					<div className="flex justify-between items-start">
						<h3 className="text-lg font-semibold text-gray-500">RECURRING</h3>
						<PlayIcon className="h-5 w-5 text-[#0078A8]" />
					</div>
					<p className="text-xl font-bold mt-2 text-[#0078A8]">
						{formatCurrency({ value: summaryData.totalSubscriptions, currency, locale })}
					</p>
					<div className="mt-3 space-y-2">
						<p className="flex justify-between items-center text-sm">
							<span className="text-gray-600">Active subscriptions:</span>
							<span className="font-medium">{data.subscriptions.length}</span>
						</p>
						<p className="flex justify-between items-center text-sm">
							<span className="text-gray-600">% of total spent:</span>
							<span className="font-medium">
								{summaryData.totalSpent > 0
									? ((summaryData.totalSubscriptions / summaryData.totalSpent) * 100).toFixed(1)
									: 0}
								%
							</span>
						</p>
					</div>
				</Card>
			</div>
		</div>
	);
}
