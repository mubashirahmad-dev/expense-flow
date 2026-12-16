'use client';

import EnhancedSummary from 'components/card/enhanced-summary-card';
import { useData } from 'components/context/data-provider';
import CardLoader from 'components/loader/card';

export default function ExpensesSummary() {
	const { data = [], loading = true } = useData();

	return (
		<div className="m-1 sm:ml-4 sm:mr-4 sm:mt-2 sm:mb-2">
			{loading ? (
				<CardLoader cards={2} className="mb-6" />
			) : (
				<EnhancedSummary incomes={data.income} expenses={data.expenses} />
			)}
		</div>
	);
}
