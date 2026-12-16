'use client';

import EnhancedSubscriptionSummary from 'components/card/subscription-summary-card';
import { useData } from 'components/context/data-provider';
import CardLoader from 'components/loader/card';

export default function SubscriptionsSummary() {
	const { data = [], loading = true } = useData();

	return (
		<div className="ml-1 mr-1 mt-1 sm:ml-4 sm:mr-4 sm:mt-4">
			{loading ? (
				<CardLoader cards={4} className="mb-6" />
			) : (
				<EnhancedSubscriptionSummary subscriptions={data.subscriptions} income={data.income} />
			)}
		</div>
	);
}
