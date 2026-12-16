'use client';

import { createContext, useContext, useEffect, useMemo } from 'react';

import { format } from 'date-fns';
import useSWR from 'swr';

import { apiUrls } from 'lib/apiUrls';

import { dateFormat } from 'constants/date';

import { useUser } from './auth-provider';
import { useDate } from './datepicker-provider';

// Define the BalanceSheet interface based on our endpoint response
export interface BalanceSheet {
	income: number;
	expenses: number;
	investments: number;
	netResult: number;
	assets: number;
	liabilities: number;
}

// Extend this interface for future reports if needed
export interface ReportSources {
	balanceSheet?: BalanceSheet | null;
	// Additional reports can be added here in the future
}

interface ReportContextValue {
	loading: boolean;
	data: any;
}

const ReportContext = createContext<ReportContextValue>({
	loading: false,
	data: {},
});

export const ReportContextProvider = ({
	children,
	sources = ['balanceSheet'],
}: {
	children: React.ReactNode;
	sources?: Array<keyof ReportSources>;
}) => {
	const { date } = useDate();
	const { isConnected } = useUser();

	// Use the available date range
	const fromDate = date.from || date.to;
	const toDate = date.to || date.from;

	const from = useMemo(() => (fromDate ? format(fromDate, dateFormat) : ''), [fromDate]);
	const to = useMemo(() => (toDate ? format(toDate, dateFormat) : ''), [toDate]);

	// Ensure we fetch data only when dates are set and user is connected
	const shouldFetch = !!from && !!to && isConnected;

	// Define the SWR configuration for each report endpoint
	const fetchConfig = {
		balanceSheet: useSWR(shouldFetch ? apiUrls.reports.getBalanceSheet({ from, to }) : null, {
			revalidateOnReconnect: true,
		}),
		// Additional report endpoints can be added here
	};

	// Compose data from all selected report sources
	const data: ReportSources = useMemo(() => {
		return sources.reduce((acc, source) => {
			return {
				...acc,
				[source]: fetchConfig[source].data || null,
			};
		}, {} as ReportSources);
	}, [sources, ...sources.map((source) => fetchConfig[source].data)]);

	// Determine the overall loading state
	const loading = useMemo(
		() => sources.some((source) => fetchConfig[source].isLoading || !isConnected),
		[sources, isConnected, ...sources.map((source) => fetchConfig[source].isLoading)]
	);

	// Retry fetching any report with an error once the connection is restored
	useEffect(() => {
		if (isConnected) {
			sources.forEach((source) => {
				const config = fetchConfig[source];
				if (config.error) {
					config.mutate();
				}
			});
		}
	}, [
		isConnected,
		...sources.map((source) => fetchConfig[source].error),
		...sources.map((source) => fetchConfig[source].mutate),
	]);

	const contextValue = useMemo(() => ({ loading, data }), [loading, data]);

	return <ReportContext.Provider value={contextValue}>{children}</ReportContext.Provider>;
};

export const useReports = () => {
	const context = useContext(ReportContext);
	if (context === undefined || context === null) {
		throw new Error('useReports must be used within a ReportContextProvider');
	}
	return context;
};
