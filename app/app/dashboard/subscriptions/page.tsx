import { DataContextProvider } from 'components/context/data-provider';
import LayoutHeader from 'components/layout/header';

import SubscriptionsSummary from './summary';
import SubscriptionsTable from './table';

export default async function Page() {
	return (
		<>
			<LayoutHeader title="subscriptions" hasDatePicker={true} />
			<DataContextProvider sources={['subscriptions', 'income']}>
				<div className="w-full overflow-x-auto p-4 pt-3">
					<SubscriptionsSummary />
					<SubscriptionsTable />
				</div>
			</DataContextProvider>
		</>
	);
}
