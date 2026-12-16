'use client';

import Router from 'next/router';
import Script from 'next/script';

import { useEffect, useState } from 'react';

import { format } from 'date-fns';
import { Check, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

import { useUser } from 'components/context/auth-provider';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card';

import { apiUrls } from 'lib/apiUrls';
import { formatCurrency } from 'lib/formatter';

import { dateFormat } from 'constants/date';
import messages from 'constants/messages';
import { basicPlan, premiumPlan } from 'constants/usage';

declare global {
	interface Window {
		createLemonSqueezy: any;
		LemonSqueezy: {
			Url: {
				Close: () => void;
				Open: (checkoutUrl: string) => void;
			};
			Setup: ({ eventHandler }: { eventHandler: any }) => void;
		};
	}
}

export const paymentEvents = { success: 'Checkout.Success', closed: 'PaymentMethodUpdate.Closed' };

export default function Plans() {
	const { user } = useUser();
	const [loading, setLoading] = useState(false);
	const { isPremium, isPremiumEnded } = user;

	const onSuccess = async ({ order }: { order: any }, close: any) => {
		const { attributes } = order.data;
		try {
			const res = await fetch(apiUrls.user.upgrade, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					billing_start_date: format(new Date(), dateFormat),
					plan_status: premiumPlan.name,
					order_identifier: attributes.identifier,
					order_store_id: String(attributes.store_id),
					order_number: String(attributes.order_number),
					order_status: attributes.status,
				}),
			});
			if (!res.ok) {
				const error = await res.json();
				throw new Error(error.message || res.statusText);
			} else {
				toast.success(messages.payments.success);
				setTimeout(() => window.location.reload(), 6000);
			}
		} catch (error: any) {
			toast.error(error.message);
		}
	};

	const onDismiss = () => {
		toast.info(messages.payments.dismissed);
	};

	const eventHandler = async ({ event, data }: { event: any; data: any }) => {
		if (event === paymentEvents.success && window.LemonSqueezy) {
			await onSuccess(data, window.LemonSqueezy?.Url?.Close);
		} else if (event === paymentEvents.closed) {
			onDismiss();
		}
		return false;
	};

	const setupLemonSqueezy = () => {
		window.createLemonSqueezy?.();
		window.LemonSqueezy?.Setup?.({ eventHandler });
	};

	return (
		<Card className="shadow-md border-0 overflow-hidden transition-all duration-300 hover:shadow-lg">
			<CardHeader className="bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b">
				<div className="flex items-center">
					<div className="bg-[#0078A8]/10 p-2 rounded-full mr-4">
						<CreditCard className="h-6 w-6 text-[#0078A8]" />
					</div>
					<CardTitle className="text-xl font-bold">Subscription Plans</CardTitle>
				</div>
			</CardHeader>
			<CardContent className="pt-6">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{/* Basic Plan Card */}
					<div
						className={`bg-white rounded-xl shadow-md border ${!isPremium ? 'border-[#0078A8]' : 'border-gray-200'} overflow-hidden transition-all hover:shadow-lg`}
					>
						<div className={`p-6 ${!isPremium ? 'bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10' : ''}`}>
							<div className="flex justify-between items-center mb-4">
								<h3 className="text-xl font-bold text-gray-800">Basic</h3>
								{!isPremium && (
									<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0078A8] text-white">
										Active
									</span>
								)}
							</div>
							<div className="mb-4">
								<span className="text-3xl font-bold">
									{formatCurrency({ value: 0, locale: 'en', currency: 'USD' })}
								</span>
								<span className="text-gray-500 ml-1">per month</span>
							</div>
							<p className="text-sm text-gray-600 mb-4">Free forever with limited features.</p>
						</div>
						<div className="px-6 py-4">
							<ul className="space-y-3">
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Trend visualization with charts</span>
								</li>
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Add up to {basicPlan.limit} entries per account</span>
								</li>
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Track subscription billing dates</span>
								</li>
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Choose preferred currency display</span>
								</li>
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Email support available</span>
								</li>
							</ul>
						</div>
						<div className="px-6 pb-6 pt-2">
							<Button disabled={true} className="w-full bg-gray-100 text-gray-500" size="sm">
								{!isPremium ? 'Current plan' : 'Expired'}
							</Button>
						</div>
					</div>

					{/* Premium Plan Card */}
					<div
						className={`bg-white rounded-xl shadow-md ${isPremium ? 'border-[#3CAF7C] border-2' : 'border border-gray-200'} overflow-hidden transition-all hover:shadow-lg`}
					>
						<div className={`p-6 ${isPremium ? 'bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10' : ''}`}>
							<div className="flex justify-between items-center mb-4">
								<h3 className="text-xl font-bold text-gray-800">Premium</h3>
								{isPremium && (
									<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#3CAF7C] text-white">
										Active
									</span>
								)}
							</div>
							<div className="mb-4">
								<span className="text-3xl font-bold">
									{formatCurrency({ value: 20, locale: 'en', currency: 'USD' })}
								</span>
								<span className="text-gray-500 ml-1">per year</span>
							</div>
							<p className="text-sm text-gray-600 mb-4">Access to all premium features.</p>
						</div>
						<div className="px-6 py-4">
							<ul className="space-y-3">
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Everything in Basic plan</span>
								</li>
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Add up to {premiumPlan.limit} entries per account</span>
								</li>
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Advanced trend visualization</span>
								</li>
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Export data as CSV</span>
								</li>
								<li className="flex items-start">
									<Check className="h-5 w-5 text-[#3CAF7C] mr-2 flex-shrink-0 mt-0.5" />
									<span className="text-sm">Priority support with quick reply</span>
								</li>
							</ul>
						</div>
						<div className="px-6 pb-6 pt-2">
							<Button
								onClick={() => {
									if (!isPremium || isPremiumEnded) {
										setLoading(true);
										window.LemonSqueezy?.Url?.Open?.('');
										setTimeout(() => setLoading(false));
									}
								}}
								disabled={(isPremium && !isPremiumEnded) || loading}
								className={`w-full ${
									isPremium && !isPremiumEnded
										? 'bg-gray-100 text-gray-500'
										: 'bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white'
								}`}
								size="sm"
							>
								{isPremium && !isPremiumEnded ? 'Current plan' : 'Go premium'}
							</Button>
						</div>
					</div>
				</div>
			</CardContent>
			<Script src="https://app.lemonsqueezy.com/js/lemon.js" async onLoad={setupLemonSqueezy} />
		</Card>
	);
}
