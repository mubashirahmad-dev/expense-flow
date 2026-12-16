import { FC, useMemo } from 'react';

import { BarChart2, Package, TrendingUp } from 'lucide-react';

import { Card } from 'components/ui/card';

import { formatNumberWithCommas } from 'lib/formatter';

interface Investment {
	id: string;
	name: string;
	notes?: string;
	price: string;
	expected_amount: string;
	units: string;
	date: string;
	category_id: string;
}

interface EnhancedInvestmentSummaryProps {
	investments?: Investment[];
}

const EnhancedInvestmentSummary: FC<EnhancedInvestmentSummaryProps> = ({ investments = [] }) => {
	const summaryData = useMemo(() => {
		// Ensure investments is an array
		const validInvestments = Array.isArray(investments) ? investments : [];

		// Safely calculate total invested amount
		const totalInvestedAmount = validInvestments.reduce((sum, investment) => {
			if (!investment || typeof investment !== 'object') return sum;

			try {
				const price = typeof investment.price === 'string' ? parseFloat(investment.price || '0') : 0;
				const units = typeof investment.units === 'string' ? parseFloat(investment.units || '0') : 0;

				if (isNaN(price) || isNaN(units)) return sum;
				return sum + price * units;
			} catch (error) {
				console.error('Error calculating investment amount:', error);
				return sum;
			}
		}, 0);

		// Safely calculate total units
		const totalUnits = validInvestments.reduce((sum, investment) => {
			if (!investment || typeof investment !== 'object') return sum;

			try {
				const units = typeof investment.units === 'string' ? parseFloat(investment.units || '0') : 0;
				return isNaN(units) ? sum : sum + units;
			} catch (error) {
				console.error('Error calculating total units:', error);
				return sum;
			}
		}, 0);

		// Safely accumulate assets by investment
		const assetsByInvestment = validInvestments.reduce(
			(acc, investment) => {
				if (!investment || typeof investment !== 'object') return acc;

				try {
					const name = typeof investment.name === 'string' ? investment.name : 'Unnamed';
					const price = typeof investment.price === 'string' ? parseFloat(investment.price || '0') : 0;
					const units = typeof investment.units === 'string' ? parseFloat(investment.units || '0') : 0;

					if (isNaN(price) || isNaN(units)) return acc;

					const amount = price * units;

					if (!acc[name]) {
						acc[name] = { totalAmount: 0, totalUnits: 0 };
					}

					acc[name].totalAmount += amount;
					acc[name].totalUnits += units;
					return acc;
				} catch (error) {
					console.error('Error processing investment:', error);
					return acc;
				}
			},
			{} as Record<string, { totalAmount: number; totalUnits: number }>
		);

		// Find top asset by amount
		let topAssetName = '';
		let topAssetAmount = 0;
		let topAssetUnits = 0;

		try {
			Object.entries(assetsByInvestment || {}).forEach(([name, data]) => {
				if (data && typeof data === 'object' && data.totalAmount > topAssetAmount) {
					topAssetName = name;
					topAssetAmount = data.totalAmount;
					topAssetUnits = data.totalUnits;
				}
			});
		} catch (error) {
			console.error('Error finding top asset by amount:', error);
		}

		// Find asset with most units
		let mostUnitsAssetName = '';
		let mostUnitsAmount = 0;

		try {
			Object.entries(assetsByInvestment || {}).forEach(([name, data]) => {
				if (data && typeof data === 'object' && data.totalUnits > mostUnitsAmount) {
					mostUnitsAssetName = name;
					mostUnitsAmount = data.totalUnits;
				}
			});
		} catch (error) {
			console.error('Error finding asset with most units:', error);
		}

		// Calculate additional metrics with safety checks
		const uniqueAssetCount = Object.keys(assetsByInvestment || {}).length;
		const averageInvestmentPerAsset = uniqueAssetCount > 0 ? totalInvestedAmount / uniqueAssetCount : 0;
		const averageUnitPrice = totalUnits > 0 ? totalInvestedAmount / totalUnits : 0;
		const topAssetAveragePrice = topAssetUnits > 0 ? topAssetAmount / topAssetUnits : 0;

		return {
			totalInvestments: validInvestments.length,
			totalInvestedAmount,
			totalUnits,
			uniqueAssetCount,
			topAssetName,
			topAssetAmount,
			topAssetUnits,
			topAssetAveragePrice,
			mostUnitsAssetName,
			mostUnitsAmount,
			averageInvestmentPerAsset,
			averageUnitPrice,
		};
	}, [investments]);

	// Mini chart data (simplified for this example)
	const chartData = [65, 75, 85, 90, 95];

	// Safe formatter wrapper
	const safeFormatNumber = (value: number | string): string => {
		try {
			const numValue = typeof value === 'number' ? value : parseFloat(value || '0');
			return isNaN(numValue) ? '0' : formatNumberWithCommas(numValue);
		} catch (error) {
			console.error('Error formatting number:', error);
			return '0';
		}
	};

	// Safe formatter for decimal values
	const safeFormatDecimal = (value: number): string => {
		try {
			if (isNaN(value)) return '0.00';
			const formatted = value.toFixed(2);
			return safeFormatNumber(formatted);
		} catch (error) {
			console.error('Error formatting decimal:', error);
			return '0.00';
		}
	};

	return (
		<div className="space-y-4">
			{/* Main summary container - top section with cards */}
			<Card className="p-0 overflow-hidden shadow-md bg-white border border-gray-100">
				<div className="flex flex-col md:flex-row">
					{/* Portfolio Summary Section */}
					<div className="w-full md:w-1/4 p-5 relative border-b md:border-b-0 md:border-r border-gray-100">
						<h3 className="text-lg font-semibold uppercase text-gray-500">PORTFOLIO SUMMARY</h3>
						<p className={`flex justify-between items-center mt-3 text-sm`}>
							Total Invested: <span className="text-blue-600">{safeFormatNumber(summaryData.totalInvestedAmount)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Total Units: <span className="text-blue-600">{safeFormatNumber(summaryData.totalUnits)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Assets:
							<span className="text-gray-700">{summaryData.uniqueAssetCount}</span>
						</p>
						<BarChart2 className="absolute top-5 right-5 h-5 w-5 text-blue-600" />
					</div>

					{/* Top Asset Section */}
					<div className="w-full md:w-1/4 p-5 relative border-b md:border-b-0 md:border-r border-gray-100">
						<h3 className="text-lg font-semibold uppercase text-gray-500">TOP BOUGHT ASSET</h3>
						<p className={`flex justify-between items-center mt-3 text-sm`}>
							Name:
							<span className="text-gray-700 truncate max-w-32">{summaryData.topAssetName || 'None'}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Invested:
							<span className="text-blue-600">{safeFormatNumber(summaryData.topAssetAmount)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Units:
							<span className="text-gray-700">{safeFormatNumber(summaryData.topAssetUnits)}</span>
						</p>
						<Package className="absolute top-5 right-5 h-5 w-5 text-blue-600" />
					</div>

					{/* Investment Details Section with Mini Chart */}
					<div className="w-full md:w-2/4 p-5 relative">
						<h3 className="text-lg font-semibold uppercase text-gray-500">INVESTMENT DETAILS</h3>
						<div className="flex items-center justify-between">
							<div className="w-full sm:w-60">
								<p className={`flex justify-between items-center mt-3 text-sm`}>
									Avg. Unit Price:
									<span className="text-blue-600">{safeFormatDecimal(summaryData.averageUnitPrice)}</span>
								</p>
								<p className="flex justify-between items-center mt-2 text-sm">
									Avg. Per Asset:
									<span className="text-blue-600">{safeFormatDecimal(summaryData.averageInvestmentPerAsset)}</span>
								</p>
								<p className="flex justify-between items-center mt-2 text-sm">
									Top Asset Avg. Price:
									<span className="text-blue-600">{safeFormatDecimal(summaryData.topAssetAveragePrice)}</span>
								</p>
							</div>

							{/* Mini chart */}
							<div className="hidden md:flex items-end space-x-2 h-14 mr-4">
								{Array.isArray(chartData) &&
									chartData.map((value, index) => {
										// Ensure value is valid
										const safeValue = typeof value === 'number' && !isNaN(value) ? value : 30;

										return (
											<div key={index} style={{ height: `${safeValue}%` }} className="w-5 rounded-sm bg-blue-500"></div>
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

export default EnhancedInvestmentSummary;
