'use client';

import { createContext, useContext, useEffect, useMemo } from 'react';

import { Expenses } from 'app/app/dashboard/expenses/types';
import { Income } from 'app/app/dashboard/income/types';
import { Investments } from 'app/app/dashboard/investments/types';
import { Subscriptions } from 'app/app/dashboard/subscriptions/types';
import { format } from 'date-fns';
import useSWR from 'swr';

import { apiUrls } from 'lib/apiUrls';

import { dateFormat } from 'constants/date';

import { useUser } from './auth-provider';
import { useDate } from './datepicker-provider';

// Updated interfaces to be more generic and flexible
interface DataSources {
	expenses?: Expenses[];
	income?: Income[];
	investments?: Investments[];
	subscriptions?: Subscriptions[];
}

interface MutationFunctions {
	mutateExpenses?: () => Promise<any> | undefined;
	mutateIncome?: () => Promise<any> | undefined;
	mutateInvestments?: () => Promise<any> | undefined;
	mutateSubscriptions?: () => Promise<any> | undefined;
}

interface DataContextValue {
	loading: boolean;
	data: any;
	mutate: any;
}

const DataContext = createContext<DataContextValue>({
	loading: false,
	data: {},
	mutate: {},
});

export const DataContextProvider = ({
	children,
	sources = ['expenses', 'income', 'investments', 'subscriptions'],
}: {
	children: React.ReactNode;
	sources?: Array<keyof DataSources>;
}) => {
	const { date } = useDate();
	const { isConnected } = useUser();

	const fromDate = date.from || date.to;
	const toDate = date.to || date.from;

	const from = useMemo(() => (fromDate ? format(fromDate, dateFormat) : ''), [fromDate]);
	const to = useMemo(() => (toDate ? format(toDate, dateFormat) : ''), [toDate]);

	// Only fetch when connected and dates are available
	const shouldFetch = !!from && !!to && isConnected;

	// Dynamic fetching based on provided sources
	const fetchConfig = {
		expenses: useSWR(shouldFetch ? apiUrls.expenses.getExpenses({ from, to }) : null, { revalidateOnReconnect: true }),
		income: useSWR(shouldFetch ? apiUrls.income.getIncome({ from, to }) : null, { revalidateOnReconnect: true }),
		investments: useSWR(shouldFetch ? apiUrls.investments.getInvestments({ from, to }) : null, {
			revalidateOnReconnect: true,
		}),
		subscriptions: useSWR(shouldFetch ? apiUrls.subscriptions.getSubscriptions({ from, to }) : null, {
			revalidateOnReconnect: true,
		}),
	};

	// Collect data and loading states
	const data: DataSources = useMemo(() => {
		return sources.reduce((acc, source) => {
			const sourceData = fetchConfig[source];
			return {
				...acc,
				[source]: sourceData?.data || [],
			};
		}, {});
	}, [sources, ...sources.map((source) => fetchConfig[source]?.data)]);

	// Collect mutation functions
	const mutate: MutationFunctions = useMemo(() => {
		return sources.reduce((acc, source) => {
			const sourceMutate = {
				expenses: fetchConfig.expenses.mutate,
				income: fetchConfig.income.mutate,
				investments: fetchConfig.investments.mutate,
				subscriptions: fetchConfig.subscriptions.mutate,
			}[source];

			return {
				...acc,
				[`mutate${source.charAt(0).toUpperCase() + source.slice(1)}`]: sourceMutate,
			};
		}, {});
	}, [sources]);

	// Collect loading states
	const loading = useMemo(
		() => sources.some((source) => fetchConfig[source].isLoading || !isConnected),
		[sources, isConnected, ...sources.map((source) => fetchConfig[source].isLoading)]
	);

	// Retry failed requests when connection is restored
	useEffect(() => {
		if (isConnected) {
			sources.forEach((source) => {
				const sourceConfig = fetchConfig[source];
				if (sourceConfig.error) {
					sourceConfig.mutate();
				}
			});
		}
	}, [
		isConnected,
		...sources.map((source) => fetchConfig[source].error),
		...sources.map((source) => fetchConfig[source].mutate),
	]);

	const contextValue = useMemo(() => ({ loading, data, mutate }), [loading, data, mutate]);

	return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};

export const useData = () => {
	const context = useContext(DataContext);
	if (context === undefined || context === null) {
		throw new Error('useData must be used within a DataContextProvider');
	}
	return context;
};
