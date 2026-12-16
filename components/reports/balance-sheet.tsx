'use client';

import React from 'react';

import { useReports } from 'components/context/report-provider';
import MainLoader from 'components/loader/main-loader';
import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card';

interface BalanceSheetItem {
	id: string | number;
	name: string;
	price: number;
	category: string;
	units?: number;
	date?: string;
}

interface BalanceSheetSummary {
	income: number;
	expenses: number;
	investments: number;
	netResult: number;
	assets: number;
	liabilities: number;
}

interface BalanceSheetDetails {
	income: BalanceSheetItem[];
	expenses: BalanceSheetItem[];
	investments: BalanceSheetItem[];
}

interface BalanceSheetData {
	summary: BalanceSheetSummary;
	details: BalanceSheetDetails;
}

interface GroupedItems {
	[category: string]: BalanceSheetItem[];
}

const EXPENSE_CATEGORIES = {
	BILLS: 'Bills',
	RENT: 'Rent',
	FOOD: 'Food',
	MEDICAL: 'Medical',
	TRANSPORTATION: 'Transportation',
	ENTERTAINMENT: 'Entertainment',
	SHOPPING: 'Shopping',
	UTILITIES: 'Utilities',
	OTHER: 'Other',
};

const INCOME_CATEGORIES = {
	SALARY: 'Salary',
	FREELANCE: 'Freelance',
	DIVIDENDS: 'Dividends',
	INTEREST: 'Interest',
	OTHER: 'Other',
};

const INVESTMENT_CATEGORIES = {
	STOCKS: 'Stocks',
	BONDS: 'Bonds',
	REAL_ESTATE: 'Real Estate',
	CRYPTO: 'Cryptocurrency',
	RETIREMENT: 'Retirement',
	OTHER: 'Other',
};

const BalanceSheet: React.FC = () => {
	const { data, loading } = useReports();

	if (loading) {
		return <MainLoader />;
	}

	if (!data?.balanceSheet) {
		return (
			<div className="flex justify-center items-center h-64">
				<div className="text-lg text-gray-600">No balance sheet data available.</div>
			</div>
		);
	}

	const balanceSheet = data.balanceSheet as BalanceSheetData;
	const { summary, details } = balanceSheet;
	const { income, expenses, investments, netResult, assets, liabilities } = summary;

	// Get current date for the report
	const reportDate = new Date().toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	});

	// Compute additional metrics
	const totalRevenue = income + investments;
	const profitMargin = totalRevenue > 0 ? ((netResult / totalRevenue) * 100).toFixed(2) : '0.00';
	const assetLiabilityRatio = liabilities > 0 ? (assets / liabilities).toFixed(2) : 'N/A';

	// Categorize items
	const categorizeItem = (item: BalanceSheetItem, itemType: 'income' | 'expense' | 'investment'): BalanceSheetItem => {
		if (item.category && item.category !== 'Uncategorized') {
			return item;
		}

		const itemNameLower = item.name.toLowerCase();

		if (itemType === 'expense') {
			if (itemNameLower.includes('rent') || itemNameLower.includes('mortgage'))
				return { ...item, category: EXPENSE_CATEGORIES.RENT };
			if (itemNameLower.includes('food') || itemNameLower.includes('grocery') || itemNameLower.includes('restaurant'))
				return { ...item, category: EXPENSE_CATEGORIES.FOOD };
			if (itemNameLower.includes('doctor') || itemNameLower.includes('medical') || itemNameLower.includes('health'))
				return { ...item, category: EXPENSE_CATEGORIES.MEDICAL };
			if (itemNameLower.includes('bill') || itemNameLower.includes('subscription'))
				return { ...item, category: EXPENSE_CATEGORIES.BILLS };
			if (itemNameLower.includes('gas') || itemNameLower.includes('electric') || itemNameLower.includes('water'))
				return { ...item, category: EXPENSE_CATEGORIES.UTILITIES };
		} else if (itemType === 'income') {
			if (itemNameLower.includes('salary') || itemNameLower.includes('wage'))
				return { ...item, category: INCOME_CATEGORIES.SALARY };
			if (itemNameLower.includes('freelance') || itemNameLower.includes('contract'))
				return { ...item, category: INCOME_CATEGORIES.FREELANCE };
		} else if (itemType === 'investment') {
			if (itemNameLower.includes('stock') || itemNameLower.includes('share'))
				return { ...item, category: INVESTMENT_CATEGORIES.STOCKS };
			if (itemNameLower.includes('bond')) return { ...item, category: INVESTMENT_CATEGORIES.BONDS };
			if (itemNameLower.includes('property') || itemNameLower.includes('real estate'))
				return { ...item, category: INVESTMENT_CATEGORIES.REAL_ESTATE };
		}

		return {
			...item,
			category:
				item.category ||
				(itemType === 'expense'
					? EXPENSE_CATEGORIES.OTHER
					: itemType === 'income'
						? INCOME_CATEGORIES.OTHER
						: INVESTMENT_CATEGORIES.OTHER),
		};
	};

	// Process and group items
	const processAndGroupItems = (items: BalanceSheetItem[], type: 'income' | 'expense' | 'investment') => {
		const processed = items.map((item) => categorizeItem(item, type));
		const grouped: GroupedItems = {};

		processed.forEach((item) => {
			const category = item.category || 'Other';
			if (!grouped[category]) {
				grouped[category] = [];
			}
			grouped[category].push(item);
		});

		return grouped;
	};

	const incomeByCategory = processAndGroupItems(details.income, 'income');
	const expensesByCategory = processAndGroupItems(details.expenses, 'expense');
	const investmentsByCategory = processAndGroupItems(details.investments, 'investment');

	// Sort categories
	const sortCategories = (groupedItems: GroupedItems, categoryOrder: string[]) => {
		return Object.entries(groupedItems).sort((a, b) => {
			const indexA = categoryOrder.indexOf(a[0]);
			const indexB = categoryOrder.indexOf(b[0]);
			if (indexA !== -1 && indexB !== -1) return indexA - indexB;
			if (indexA !== -1) return -1;
			if (indexB !== -1) return 1;
			return a[0].localeCompare(b[0]);
		});
	};

	const sortedIncomeCategories = sortCategories(incomeByCategory, Object.values(INCOME_CATEGORIES));
	const sortedExpenseCategories = sortCategories(expensesByCategory, Object.values(EXPENSE_CATEGORIES));
	const sortedInvestmentCategories = sortCategories(investmentsByCategory, Object.values(INVESTMENT_CATEGORIES));

	return (
		<div className="container mx-auto px-4 py-8 max-w-7xl">
			{/* Summary Section */}
			<Card className="mb-8 shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
				<CardHeader className="bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b">
					<div className="flex flex-col items-center">
						<CardTitle className="text-2xl font-bold text-gray-800">Summary</CardTitle>
						<p className="text-sm text-gray-600 mt-1">Report generated on {reportDate}</p>
					</div>
				</CardHeader>
				<CardContent className="p-6">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
						<SummaryCard title="Income" value={`$${income.toFixed(2)}`} positive={true} />
						<SummaryCard title="Expenses" value={`$${expenses.toFixed(2)}`} positive={false} />
						<SummaryCard title="Investments" value={`$${investments.toFixed(2)}`} positive={true} />
						<SummaryCard title="Net Result" value={`$${netResult.toFixed(2)}`} positive={netResult >= 0} />
						<SummaryCard title="Assets" value={`$${assets.toFixed(2)}`} positive={true} />
						<SummaryCard title="Liabilities" value={`$${liabilities.toFixed(2)}`} positive={false} />
						<SummaryCard title="Profit Margin" value={`${profitMargin}%`} positive={parseFloat(profitMargin) > 0} />
						<SummaryCard
							title="Asset/Liability Ratio"
							value={assetLiabilityRatio}
							positive={assetLiabilityRatio !== 'N/A' && parseFloat(assetLiabilityRatio) > 1}
						/>
					</div>
				</CardContent>
			</Card>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Income Summary */}
				<Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
					<CardHeader className="bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b">
						<CardTitle className="flex justify-center items-center text-xl font-bold text-gray-800">
							Income Summary
						</CardTitle>
					</CardHeader>
					<CardContent className="p-0">
						<div className="overflow-x-auto">
							<table className="w-full">
								<thead className="bg-gray-50">
									<tr>
										<th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Category</th>
										<th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Amount</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-200">
									{sortedIncomeCategories.map(([category, items]) => (
										<tr key={category} className="hover:bg-gray-50 transition-colors">
											<td className="px-4 py-3 text-sm font-medium text-gray-700">{category}</td>
											<td className="px-4 py-3 text-sm text-right font-medium text-[#3CAF7C]">
												${items.reduce((sum, item) => sum + Number(item.price), 0).toFixed(2)}
											</td>
										</tr>
									))}
								</tbody>
								<tfoot className="bg-gray-100">
									<tr>
										<td className="px-4 py-3 text-sm text-right font-bold text-gray-800">Total Income:</td>
										<td className="px-4 py-3 text-sm text-right font-bold text-[#3CAF7C]">${income.toFixed(2)}</td>
									</tr>
								</tfoot>
							</table>
						</div>
					</CardContent>
				</Card>

				{/* Expense Summary */}
				<Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
					<CardHeader className="bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b">
						<CardTitle className="flex justify-center items-center text-xl font-bold text-gray-800">
							Expense Summary
						</CardTitle>
					</CardHeader>
					<CardContent className="p-0">
						<div className="overflow-x-auto">
							<table className="w-full">
								<thead className="bg-gray-50">
									<tr>
										<th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Category</th>
										<th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Amount</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-200">
									{sortedExpenseCategories.map(([category, items]) => (
										<tr key={category} className="hover:bg-gray-50 transition-colors">
											<td className="px-4 py-3 text-sm font-medium text-gray-700">{category}</td>
											<td className="px-4 py-3 text-sm text-right font-medium text-[#0078A8]">
												${items.reduce((sum, item) => sum + Number(item.price), 0).toFixed(2)}
											</td>
										</tr>
									))}
								</tbody>
								<tfoot className="bg-gray-100">
									<tr>
										<td className="px-4 py-3 text-sm text-right font-bold text-gray-800">Total Expenses:</td>
										<td className="px-4 py-3 text-sm text-right font-bold text-[#0078A8]">${expenses.toFixed(2)}</td>
									</tr>
								</tfoot>
							</table>
						</div>
					</CardContent>
				</Card>

				{/* Investment Summary */}
				<Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
					<CardHeader className="bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b">
						<CardTitle className="flex justify-center items-center text-xl font-bold text-gray-800">
							Investment Summary
						</CardTitle>
					</CardHeader>
					<CardContent className="p-0">
						<div className="overflow-x-auto">
							<table className="w-full">
								<thead className="bg-gray-50">
									<tr>
										<th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Category</th>
										<th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Amount</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-200">
									{sortedInvestmentCategories.map(([category, items]) => (
										<tr key={category} className="hover:bg-gray-50 transition-colors">
											<td className="px-4 py-3 text-sm font-medium text-gray-700">{category}</td>
											<td className="px-4 py-3 text-sm text-right font-medium text-[#3CAF7C]">
												${items.reduce((sum, item) => sum + Number(item.price), 0).toFixed(2)}
											</td>
										</tr>
									))}
								</tbody>
								<tfoot className="bg-gray-100">
									<tr>
										<td className="px-4 py-3 text-sm text-right font-bold text-gray-800">Total Investments:</td>
										<td className="px-4 py-3 text-sm text-right font-bold text-[#3CAF7C]">${investments.toFixed(2)}</td>
									</tr>
								</tfoot>
							</table>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

interface SummaryCardProps {
	title: string;
	value: string;
	positive: boolean;
}

const SummaryCard = ({ title, value, positive }: SummaryCardProps) => {
	return (
		<div className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow duration-300">
			<p className="text-sm text-gray-600 mb-1">{title}</p>
			<p className={`text-lg font-bold ${positive ? 'text-[#3CAF7C]' : 'text-[#a80b00]'}`}>{value}</p>
		</div>
	);
};

export default BalanceSheet;
