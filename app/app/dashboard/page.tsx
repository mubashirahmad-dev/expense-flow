import dynamic from 'next/dynamic';

import { Suspense } from 'react';

import { OverviewContextProvider } from 'components/context/overview-provider';
import LayoutHeader from 'components/layout/header';
import MainLoader from 'components/loader/main-loader';

import AddData from './add-data';
import Charts from './charts';

const Summary = dynamic(() => import('app/app/dashboard/summary'), {
	ssr: true,
	loading: () => <></>,
});

export default async function Page() {
	return (
		<>
			<LayoutHeader title="overview" hasDatePicker={true} />
			<Suspense fallback={<></>}>
				<OverviewContextProvider>
					<Suspense fallback={<MainLoader />}>
						<div className="w-full overflow-x-auto p-4 pt-3">
							<Summary />
							<Charts />
						</div>
					</Suspense>
					<AddData />
				</OverviewContextProvider>
			</Suspense>
		</>
	);
}
