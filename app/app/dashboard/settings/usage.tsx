'use client';

import { addYears, format } from 'date-fns';
import { BarChart2 } from 'lucide-react';

import { useUser } from 'components/context/auth-provider';
import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card';
import { Label } from 'components/ui/label';
import { Progress } from 'components/ui/progress';

import { formatDate } from 'lib/formatter';

import { dateFormat } from 'constants/date';
import { basicPlan, premiumPlan } from 'constants/usage';

export default function Usage() {
	const { user } = useUser();
	const { usage, locale, isPremium, isPremiumPlanEnded } = user;
	const usageLimit = isPremium ? premiumPlan.limit : basicPlan.limit;
	const usagePercentage = (usage / usageLimit) * 100;

	// Determine the color for the progress bar based on usage
	const getProgressColor = () => {
		if (usagePercentage < 50) return 'from-[#3CAF7C] to-[#3CAF7C]';
		if (usagePercentage < 80) return 'from-[#FFA500] to-[#FFA500]';
		return 'from-[#FF4500] to-[#FF4500]';
	};

	return (
		<Card className="shadow-md border-0 overflow-hidden transition-all duration-300 hover:shadow-lg">
			<CardHeader className="bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b">
				<div className="flex items-center">
					<div className="bg-[#0078A8]/10 p-2 rounded-full mr-4">
						<BarChart2 className="h-6 w-6 text-[#0078A8]" />
					</div>
					<CardTitle className="text-xl font-bold">Usage Statistics</CardTitle>
				</div>
			</CardHeader>
			<CardContent className="pt-6">
				<div className="flex items-center justify-between mb-3">
					<div>
						<Label className="block font-medium text-gray-700" htmlFor="usage">
							Entries Added
						</Label>
						<p className="mt-1 text-sm tabular-nums text-gray-600">
							<span className="font-bold text-[#0078A8]">{usage}</span> of{' '}
							<span className="font-bold">{usageLimit}</span>
						</p>
					</div>
					<p className="text-sm font-medium px-3 py-1 bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 rounded-full">
						{usageLimit - usage} entries left
					</p>
				</div>
				<Progress
					value={usagePercentage}
					className={`h-3 bg-gray-100 rounded-full`}
					// indicatorClassName={`bg-gradient-to-r ${getProgressColor()}`}
				/>
				<div className="mt-5">
					{isPremium && !isPremiumPlanEnded ? (
						<div className="flex items-center p-3 bg-[#0078A8]/5 rounded-lg">
							<div className="flex-shrink-0 mr-3">
								<div className="w-2 h-2 bg-[#3CAF7C] rounded-full"></div>
							</div>
							<p className="text-sm text-gray-700">
								Next billing date:{' '}
								<span className="font-medium">
									{formatDate({ date: format(addYears(new Date(user.billing_start_date), 1), dateFormat), locale })}
								</span>
							</p>
						</div>
					) : null}

					{isPremiumPlanEnded ? (
						<div className="flex items-center p-3 bg-orange-50 rounded-lg text-orange-700 border border-orange-100">
							<p className="text-sm">
								<span className="font-medium">Premium plan ended</span> - Renew to continue enjoying premium benefits
							</p>
						</div>
					) : null}
				</div>
			</CardContent>
		</Card>
	);
}
