'use client';

import EnhancedInvestmentSummary from 'components/card/investment-summary-card';
import { useData } from 'components/context/data-provider';
import CardLoader from 'components/loader/card';

export default function InvestmentsSummary() {
	const { data = [], loading = true } = useData();

	return (
		<div className="ml-1 mr-1 mt-1 sm:ml-4 sm:mr-4 sm:mt-4">
			{loading ? (
				<CardLoader cards={2} className="mb-6" />
			) : (
				<EnhancedInvestmentSummary investments={data.investments || []} />
			)}
		</div>
	);
}
