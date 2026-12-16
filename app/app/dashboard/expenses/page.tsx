import { Suspense } from 'react';

import { DataContextProvider } from 'components/context/data-provider';
import LayoutHeader from 'components/layout/header';

import ExpensesSummary from './summary';
import ExpenseTable from './table';

export default async function Page() {
	return (
		<>
			<Suspense fallback={<></>}>
				<LayoutHeader title="expenses" hasDatePicker={true} />
				<DataContextProvider sources={['expenses', 'income']}>
					<div className="w-full overflow-x-auto p-4 pt-3">
						<ExpensesSummary />
						<ExpenseTable />
					</div>
				</DataContextProvider>
			</Suspense>
		</>
	);
}
