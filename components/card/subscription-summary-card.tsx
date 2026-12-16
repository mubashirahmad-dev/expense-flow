import { FC, useMemo } from 'react';

import { useMediaQuery } from 'hooks/use-media-query';
import { AlertCircle, Calendar, Clock } from 'lucide-react';

import { Card } from 'components/ui/card';

import { formatNumberWithCommas } from 'lib/formatter';

interface Subscription {
	id: string;
	name: string;
	notes?: string;
	price: string;
	expected_amount: string;
	paid: string;
	notify: boolean;
	date: string;
	url?: string;
	active?: boolean;
	cancelled_at?: string;
	renewal_date?: string;
	paid_dates?: string[];
}

interface Income {
	id: string;
	name: string;
	price: string;
	expected_amount: string;
	category: string;
	date: string;
	notes?: string;
	category_id: string;
}

interface EnhancedSubscriptionSummaryProps {
	subscriptions?: Subscription[];
	income?: Income[];
}

const EnhancedSubscriptionSummary: FC<EnhancedSubscriptionSummaryProps> = ({ subscriptions = [], income = [] }) => {
	// Defensive check for media query hook
	const isDesktop = useMediaQuery('(min-width: 768px)') ?? false;

	const summaryData = useMemo(() => {
		// Ensure subscriptions is an array
		const validSubscriptions = Array.isArray(subscriptions) ? subscriptions : [];
		// Ensure income is an array
		const validIncome = Array.isArray(income) ? income : [];

		if (validSubscriptions.length === 0) {
			return {
				totalSubscriptions: 0,
				activeSubscriptions: 0,
				cancelledSubscriptions: 0,
				totalMonthlyCost: 0,
				totalExpectedCost: 0,
				costVariance: 0,
				mostExpensiveSub: { name: 'None', price: 0 },
				upcomingRenewals: 0,
				notificationEnabledSubs: 0,
				annualCost: 0,
				netMonthlyIncome: 0,
				totalIncome: 0,
			};
		}

		// Safely filter subscriptions
		const activeSubscriptions = validSubscriptions.filter(
			(sub) => sub && typeof sub === 'object' && sub.active !== false
		);
		const cancelledSubscriptions = validSubscriptions.filter(
			(sub) => sub && typeof sub === 'object' && sub.active === false
		);

		// Safe price aggregation with defensive parsing
		const totalMonthlyCost = activeSubscriptions.reduce((sum, sub) => {
			if (!sub || typeof sub !== 'object') return sum;
			const price = typeof sub.price === 'string' ? parseFloat(sub.price || '0') : 0;
			return isNaN(price) ? sum : sum + price;
		}, 0);

		const totalExpectedCost = activeSubscriptions.reduce((sum, sub) => {
			if (!sub || typeof sub !== 'object') return sum;
			const expected = typeof sub.expected_amount === 'string' ? parseFloat(sub.expected_amount || '0') : 0;
			return isNaN(expected) ? sum : sum + expected;
		}, 0);

		const costVariance = totalMonthlyCost - totalExpectedCost;

		// Find most expensive subscription with validation
		let mostExpensiveSub = { name: 'None', price: 0 };
		activeSubscriptions.forEach((sub) => {
			if (!sub || typeof sub !== 'object') return;
			const name = typeof sub.name === 'string' ? sub.name : 'Unnamed';
			const price = typeof sub.price === 'string' ? parseFloat(sub.price || '0') : 0;
			if (!isNaN(price) && price > mostExpensiveSub.price) {
				mostExpensiveSub = { name, price };
			}
		});

		// Date handling with validation
		const today = new Date();
		const nextWeek = new Date();
		nextWeek.setDate(today.getDate() + 7);

		const upcomingRenewals = activeSubscriptions.filter((sub) => {
			try {
				if (!sub || typeof sub !== 'object' || !sub.renewal_date || typeof sub.renewal_date !== 'string') {
					return false;
				}

				const renewalDate = new Date(sub.renewal_date);
				if (isNaN(renewalDate.getTime())) return false;

				return renewalDate >= today && renewalDate <= nextWeek;
			} catch (e) {
				console.error('Error processing renewal date:', e);
				return false;
			}
		});

		// Safe notification check
		const notificationEnabledSubs = activeSubscriptions.filter(
			(sub) => sub && typeof sub === 'object' && sub.notify === true
		);

		// Safe income calculation
		const totalIncome = validIncome.reduce((sum, inc) => {
			if (!inc || typeof inc !== 'object') return sum;
			const incomeAmount = typeof inc.price === 'string' ? parseFloat(inc.price || '0') : 0;
			return isNaN(incomeAmount) ? sum : sum + incomeAmount;
		}, 0);

		const netMonthlyIncome = totalIncome - totalMonthlyCost;

		return {
			totalSubscriptions: validSubscriptions.length,
			activeSubscriptions: activeSubscriptions.length,
			cancelledSubscriptions: cancelledSubscriptions.length,
			totalMonthlyCost,
			totalExpectedCost,
			costVariance,
			mostExpensiveSub,
			upcomingRenewals: upcomingRenewals.length,
			notificationEnabledSubs: notificationEnabledSubs.length,
			annualCost: totalMonthlyCost * 12,
			totalIncome,
			netMonthlyIncome,
		};
	}, [subscriptions, income]);

	const chartData = useMemo(() => {
		// Ensure subscriptions is an array
		const validSubscriptions = Array.isArray(subscriptions) ? subscriptions : [];

		if (validSubscriptions.length === 0) {
			return [30, 40, 50, 60, 70];
		}

		// Safe sorting with null checks and validation
		const topSubscriptions = [...validSubscriptions]
			.filter((sub) => sub && typeof sub === 'object')
			.sort((a, b) => {
				const priceA = typeof a.price === 'string' ? parseFloat(a.price || '0') : 0;
				const priceB = typeof b.price === 'string' ? parseFloat(b.price || '0') : 0;
				return isNaN(priceA) || isNaN(priceB) ? 0 : priceB - priceA;
			})
			.slice(0, 5);

		const prices = topSubscriptions
			.map((sub) => {
				return typeof sub.price === 'string' ? parseFloat(sub.price || '0') : 0;
			})
			.filter((price) => !isNaN(price));

		const maxPrice = prices.length > 0 ? Math.max(...prices) : 100;

		if (maxPrice <= 0) {
			return [30, 40, 50, 60, 70];
		}

		return topSubscriptions.map((sub) => {
			const price = typeof sub.price === 'string' ? parseFloat(sub.price || '0') : 0;
			return isNaN(price) ? 30 : Math.max(30, (price / maxPrice) * 100);
		});
	}, [subscriptions]);

	// Safe formatter wrapper
	const safeFormatNumber = (value: number): string => {
		try {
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
					{/* Monthly Summary Section */}
					<div className="w-full md:w-1/4 p-5 relative border-b md:border-b-0 md:border-r border-gray-100">
						<h3 className="text-lg font-semibold uppercase text-gray-500">MONTHLY SUMMARY</h3>
						<p className={`flex justify-between items-center mt-3 text-sm`}>
							Monthly Cost: <span className="text-purple-600">${safeFormatNumber(summaryData.totalMonthlyCost)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Expected Cost: <span className="text-purple-600">${safeFormatNumber(summaryData.totalExpectedCost)}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Variance:
							<span className={`${summaryData.costVariance <= 0 ? 'text-green-600' : 'text-red-600'}`}>
								{summaryData.costVariance <= 0 ? '' : '+'}${safeFormatNumber(Math.abs(summaryData.costVariance))}
							</span>
						</p>
						<Calendar className="absolute top-5 right-5 h-5 w-5 text-purple-600" />
					</div>

					{/* Subscription Status Section */}
					<div className="w-full md:w-1/4 p-5 relative border-b md:border-b-0 md:border-r border-gray-100">
						<h3 className="text-lg font-semibold uppercase text-gray-500">SUBSCRIPTION STATUS</h3>
						<p className={`flex justify-between items-center mt-3 text-sm`}>
							Active:
							<span className="text-green-600">{summaryData.activeSubscriptions}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							Cancelled:
							<span className="text-gray-600">{summaryData.cancelledSubscriptions}</span>
						</p>
						<p className="flex justify-between items-center mt-2 text-sm">
							With Notifications:
							<span className="text-blue-600">{summaryData.notificationEnabledSubs}</span>
						</p>
						{summaryData.upcomingRenewals > 0 ? (
							<AlertCircle className="absolute top-5 right-5 h-5 w-5 text-amber-500" />
						) : (
							<Clock className="absolute top-5 right-5 h-5 w-5 text-purple-600" />
						)}
					</div>

					{/* Subscription Details Section with Mini Chart */}
					<div className="w-full md:w-2/4 p-5 relative">
						<h3 className="text-lg font-semibold uppercase text-gray-500">SUBSCRIPTION INSIGHTS</h3>
						<div className="flex items-center justify-between">
							<div className="w-full sm:w-60">
								<p className={`flex justify-between items-center mt-3 text-sm`}>
									Annual Cost:
									<span className="text-purple-600">${safeFormatNumber(summaryData.annualCost)}</span>
								</p>
								<p className="flex justify-between items-center mt-2 text-sm">
									Most Expensive:
									<span className="text-gray-700 truncate max-w-32">
										{summaryData.mostExpensiveSub?.name || 'None'}
									</span>
								</p>
								<p className="flex justify-between items-center mt-2 text-sm">
									Upcoming Renewals:
									<span
										className={`${summaryData.upcomingRenewals > 0 ? 'text-amber-500 font-medium' : 'text-gray-700'}`}
									>
										{summaryData.upcomingRenewals}
									</span>
								</p>
								{Array.isArray(income) && income.length > 0 && (
									<p className="flex justify-between items-center mt-2 text-sm">
										Net Monthly:
										<span
											className={`${summaryData.netMonthlyIncome >= 0 ? 'text-green-600' : 'text-red-600'} font-medium`}
										>
											${safeFormatNumber(Math.abs(summaryData.netMonthlyIncome))}
											{summaryData.netMonthlyIncome < 0 ? ' (deficit)' : ''}
										</span>
									</p>
								)}
							</div>

							{/* Mini chart - improved error handling */}
							{isDesktop && Array.isArray(chartData) && chartData.length > 0 && (
								<div className="hidden md:flex items-end space-x-2 h-14 mr-4">
									{chartData.map((value, index) => {
										// Safe access to subscriptions
										const validSubscriptions = Array.isArray(subscriptions) ? subscriptions : [];

										// Get the corresponding subscription if available
										let subscription = null;
										if (validSubscriptions.length > 0) {
											const sorted = [...validSubscriptions]
												.filter((sub) => sub && typeof sub === 'object')
												.sort((a, b) => {
													const priceA = typeof a.price === 'string' ? parseFloat(a.price || '0') : 0;
													const priceB = typeof b.price === 'string' ? parseFloat(b.price || '0') : 0;
													return isNaN(priceA) || isNaN(priceB) ? 0 : priceB - priceA;
												});

											subscription = index < sorted.length ? sorted[index] : null;
										}

										const title = subscription
											? `${subscription.name || 'Unnamed'}: $${subscription.price || '0'}`
											: `Bar ${index + 1}`;

										// Ensure value is valid
										const safeValue = typeof value === 'number' && !isNaN(value) ? value : 30;

										return (
											<div
												key={index}
												style={{ height: `${safeValue}%` }}
												className="w-5 rounded-sm bg-purple-500"
												title={title}
											></div>
										);
									})}
								</div>
							)}
						</div>
					</div>
				</div>
			</Card>
		</div>
	);
};

export default EnhancedSubscriptionSummary;
