import { FC, useMemo } from 'react';

import { TrendingDown, TrendingUp } from 'lucide-react';

import { Card } from 'components/ui/card';

import { formatNumberWithCommas } from 'lib/formatter';

// Since the types import might be missing in the example,
// I'll create a simple interface here to ensure type safety
interface Income {
	id: string;
	price: string;
	expected_amount: string;
	[key: string]: any;
}

interface Expense {
	id: string;
	price: string;
	expected_amount: string;
	[key: string]: any;
}

interface EnhancedSummaryProps {
	incomes?: Income[];
	expenses?: Expense[];
}

const EnhancedSummary: FC<EnhancedSummaryProps> = ({ incomes = [], expenses = [] }) => {
	const summaryData = useMemo(() => {
		// Ensure incomes and expenses are arrays
		const validIncomes = Array.isArray(incomes) ? incomes : [];
		const validExpenses = Array.isArray(expenses) ? expenses : [];

		// Safely calculate total actual income
		const totalActualIncome = validIncomes.reduce((sum, income) => {
			if (!income || typeof income !== 'object') return sum;

			try {
				const price = typeof income.price === 'string' ? parseFloat(income.price || '0') : 0;
				return isNaN(price) ? sum : sum + price;
			} catch (error) {
				console.error('Error calculating actual income:', error);
				return sum;
			}
		}, 0);

		// Safely calculate total expected income
		const totalExpectedIncome = validIncomes.reduce((sum, income) => {
			if (!income || typeof income !== 'object') return sum;

			try {
				const expected = typeof income.expected_amount === 'string' ? parseFloat(income.expected_amount || '0') : 0;
				return isNaN(expected) ? sum : sum + expected;
			} catch (error) {
				console.error('Error calculating expected income:', error);
				return sum;
			}
		}, 0);

		// Safely calculate total actual expense
		const totalActualExpense = validExpenses.reduce((sum, expense) => {
			if (!expense || typeof expense !== 'object') return sum;

			try {
				const price = typeof expense.price === 'string' ? parseFloat(expense.price || '0') : 0;
				return isNaN(price) ? sum : sum + price;
			} catch (error) {
				console.error('Error calculating actual expense:', error);
				return sum;
			}
		}, 0);

		// Safely calculate total expected expense
		const totalExpectedExpense = validExpenses.reduce((sum, expense) => {
			if (!expense || typeof expense !== 'object') return sum;

			try {
				const expected = typeof expense.expected_amount === 'string' ? parseFloat(expense.expected_amount || '0') : 0;
				return isNaN(expected) ? sum : sum + expected;
			} catch (error) {
				console.error('Error calculating expected expense:', error);
				return sum;
			}
		}, 0);

		// Calculate derived metrics with safety checks
		const netIncome = totalActualIncome - totalExpectedIncome;
		const netExpenses = totalActualExpense - totalExpectedExpense;
		const profitLoss = totalActualIncome - totalActualExpense;
		const expectedProfitLoss = totalExpectedIncome - totalExpectedExpense;

		// Safe percentage calculations
		let incomePercentage = 0;
		let expensesPercentage = 0;

		try {
			incomePercentage = totalExpectedIncome > 0 ? (totalActualIncome / totalExpectedIncome) * 100 : 0;
		} catch (error) {
			console.error('Error calculating income percentage:', error);
		}

		try {
			expensesPercentage = totalExpectedExpense > 0 ? (totalActualExpense / totalExpectedExpense) * 100 : 0;
		} catch (error) {
			console.error('Error calculating expenses percentage:', error);
		}

		return {
			expectedIncome: totalExpectedIncome,
			actualIncome: totalActualIncome,
			expectedExpenses: totalExpectedExpense,
			actualExpenses: totalActualExpense,
			netIncome,
			netExpenses,
			profitLoss,
			expectedProfitLoss,
			incomePercentage,
			expensesPercentage,
		};
	}, [incomes, expenses]);

	// Mini chart data (simplified for this example)
	const chartData = [65, 80, 90, 75, 95];

	// Safe formatter wrapper
	const safeFormatNumber = (value: number): string => {
		try {
			if (isNaN(value)) return '0';
			return formatNumberWithCommas(value);
		} catch (error) {
			console.error('Error formatting number:', error);
			return '0';
		}
	};

	return (
		<div className="space-y-4">
			{/* Main summary container - top section with cards */}
			<Card className="p-0 overflow-hidden shadow-md bg-white border border-gray-100">
				<div className="flex flex-col md:flex-row">
					{/* Income Section */}
					<div className="w-full md:w-1/4 p-5 relative border-b md:border-b-0 md:border-r border-gray-100">
						<h3 className="text-lg font-semibold uppercase text-gray-500">INCOME</h3>
						<p className={`flex justify-between items-center mt-3 text-sm`}>
							Actual: <span className="text-green-600">{safeFormatNumber(summaryData.actualIncome)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Expected: <span className="text-green-600">{safeFormatNumber(summaryData.expectedIncome)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Net:
							<span className={`${summaryData.netIncome >= 0 ? `text-green-600` : `text-red-600`}`}>
								{safeFormatNumber(summaryData.netIncome)}
							</span>
						</p>
						{summaryData.netIncome >= 0 ? (
							<TrendingUp className="absolute top-5 right-5 h-5 w-5 text-green-600" />
						) : (
							<TrendingDown className="absolute top-5 right-5 h-5 w-5 text-red-500" />
						)}
					</div>

					{/* Expenses Section */}
					<div className="w-full md:w-1/4 p-5 relative border-b md:border-b-0 md:border-r border-gray-100">
						<h3 className="text-lg font-semibold uppercase text-gray-500">EXPENSES</h3>
						<p className={`flex justify-between items-center mt-3 text-sm`}>
							Actual: <span className="text-red-600">{safeFormatNumber(summaryData.actualExpenses)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Expected: <span className="text-red-600">{safeFormatNumber(summaryData.expectedExpenses)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Net:
							<span className={`${summaryData.netExpenses >= 0 ? `text-red-600` : `text-green-600`}`}>
								{safeFormatNumber(summaryData.netExpenses)}
							</span>
						</p>
						{summaryData.netExpenses <= 0 ? (
							<TrendingUp className="absolute top-5 right-5 h-5 w-5 text-green-600" />
						) : (
							<TrendingDown className="absolute top-5 right-5 h-5 w-5 text-red-500" />
						)}
					</div>

					{/* Profit/Loss Section with Mini Chart */}
					<div className="w-full md:w-2/4 p-5 relative">
						<h3 className="text-lg font-semibold uppercase text-gray-500">PROFIT/LOSS</h3>
						<div className="flex items-center justify-between">
							<div className="w-full sm:w-60">
								<p className={`flex justify-between items-center mt-3 text-sm`}>
									Actual:{' '}
									<span className={`${summaryData.profitLoss >= 0 ? `text-green-600` : `text-red-600`}`}>
										{safeFormatNumber(summaryData.profitLoss)}
									</span>
								</p>
								<p className="flex justify-between items-center mt-2 text-sm">
									Expected:{' '}
									<span className={`${summaryData.expectedProfitLoss >= 0 ? `text-green-600` : `text-red-600`}`}>
										{safeFormatNumber(summaryData.expectedProfitLoss)}
									</span>
								</p>
							</div>

							{/* Mini chart */}
							<div className="hidden md:flex items-end space-x-2 h-14 mr-4">
								{Array.isArray(chartData) &&
									chartData.map((value, index) => {
										// Ensure value is valid
										const safeValue = typeof value === 'number' && !isNaN(value) ? value : 30;

										return (
											<div
												key={index}
												style={{ height: `${safeValue}%` }}
												className={`w-5 rounded-sm ${summaryData.profitLoss >= 0 ? 'bg-green-500' : 'bg-red-500'}`}
											></div>
										);
									})}
							</div>
						</div>
					</div>
				</div>
			</Card>
		</div>
	);
};

export default EnhancedSummary;
