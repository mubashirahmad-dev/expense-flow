import React from 'react';

import { ReportContextProvider } from 'components/context/report-provider';
import LayoutHeader from 'components/layout/header';

import Reports from './reports';

export default function Page() {
	return (
		<>
			<LayoutHeader title="income" hasDatePicker={true} />
			<ReportContextProvider>
				<div>
					<Reports />
				</div>
			</ReportContextProvider>
		</>
	);
}
