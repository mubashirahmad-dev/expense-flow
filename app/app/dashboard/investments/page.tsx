import { DataContextProvider } from 'components/context/data-provider';
import LayoutHeader from 'components/layout/header';

import InvestmentsSummary from './summary';
import DataTable from './table';

export default async function Page() {
	return (
		<>
			<LayoutHeader title="investments" hasDatePicker={true} />
			<DataContextProvider sources={['investments', 'income']}>
				<div className="w-full overflow-x-auto p-4 pt-3">
					<InvestmentsSummary />
					<DataTable />
				</div>
			</DataContextProvider>
		</>
	);
}
