import { ReportContextProvider } from 'components/context/report-provider';
import LayoutHeader from 'components/layout/header';
import BalanceSheet from 'components/reports/balance-sheet';

export default function Page() {
	return (
		<>
			<LayoutHeader title="Balance Sheet" hasDatePicker={true} />
			<ReportContextProvider>
				<div>
					<BalanceSheet />
				</div>
			</ReportContextProvider>
		</>
	);
}
