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

interface Data {
	expenses: Expenses[];
	income: Income[];
	subscriptions: Subscriptions[];
	investments: Investments[];
	mutate: {
		mutateExpenses: () => Promise<any> | undefined;
		mutateIncome: () => Promise<any> | undefined;
		mutateInvestments: () => Promise<any> | undefined;
		mutateSubscriptions: () => Promise<any> | undefined;
	};
}

interface OverviewContextValue {
	loading: boolean;
	data: Data;
}

const OverviewContext = createContext<OverviewContextValue | null>(null);

export const OverviewContextProvider = ({ children }: { children: React.ReactNode }) => {
	const { date } = useDate();
	const { isConnected } = useUser();

	const fromDate = date.from || date.to;
	const toDate = date.to || date.from;

	const from = useMemo(() => (fromDate ? format(fromDate, dateFormat) : ''), [fromDate]);
	const to = useMemo(() => (toDate ? format(toDate, dateFormat) : ''), [toDate]);

	// Only fetch when connected and dates are available
	const shouldFetch = !!from && !!to && isConnected;

	const {
		data: expensesData = [],
		isLoading: isExpenseLoading,
		mutate: mutateExpenses,
		error: expensesError,
	} = useSWR(shouldFetch ? apiUrls.expenses.getExpenses({ from, to }) : null, {
		revalidateOnReconnect: true,
	});

	const {
		data: investmentsData = [],
		isLoading: isInvestmentsLoading,
		mutate: mutateInvestments,
		error: investmentsError,
	} = useSWR(shouldFetch ? apiUrls.investments.getInvestments({ from, to }) : null, {
		revalidateOnReconnect: true,
	});

	const {
		data: incomeData = [],
		isLoading: isIncomeLoading,
		mutate: mutateIncome,
		error: incomeError,
	} = useSWR(shouldFetch ? apiUrls.income.getIncome({ from, to }) : null, {
		revalidateOnReconnect: true,
	});

	const {
		data: subscriptionsData = [],
		isLoading: isSubscriptionsLoading,
		mutate: mutateSubscriptions,
		error: subscriptionsError,
	} = useSWR(shouldFetch ? apiUrls.subscriptions.getSubscriptions({ from, to }) : null, {
		revalidateOnReconnect: true,
	});

	// Retry failed requests when connection is restored
	useEffect(() => {
		if (isConnected) {
			if (expensesError) mutateExpenses();
			if (investmentsError) mutateInvestments();
			if (incomeError) mutateIncome();
			if (subscriptionsError) mutateSubscriptions();
		}
	}, [
		isConnected,
		expensesError,
		investmentsError,
		incomeError,
		subscriptionsError,
		mutateExpenses,
		mutateInvestments,
		mutateIncome,
		mutateSubscriptions,
	]);

	const data: Data = useMemo(
		() => ({
			expenses: expensesData,
			investments: investmentsData,
			income: incomeData,
			subscriptions: subscriptionsData,
			mutate: {
				mutateExpenses,
				mutateIncome,
				mutateInvestments,
				mutateSubscriptions,
			},
		}),
		[
			expensesData,
			investmentsData,
			incomeData,
			subscriptionsData,
			mutateExpenses,
			mutateIncome,
			mutateInvestments,
			mutateSubscriptions,
		]
	);

	const loading = useMemo(
		() => isExpenseLoading || isInvestmentsLoading || isIncomeLoading || isSubscriptionsLoading || !isConnected,
		[isExpenseLoading, isInvestmentsLoading, isIncomeLoading, isSubscriptionsLoading, isConnected]
	);

	const contextValue = useMemo(() => ({ loading, data }), [loading, data]);

	return <OverviewContext.Provider value={contextValue}>{children}</OverviewContext.Provider>;
};

export const useOverview = () => {
	const context = useContext(OverviewContext);
	if (context === undefined || context === null) {
		throw new Error('useOverview must be used within an OverviewContextProvider');
	}
	return context;
};
