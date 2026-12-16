'use client';

import { useMemo } from 'react';

import { Banknote, Briefcase, PiggyBank, PlayIcon, Wallet2 } from 'lucide-react';

import EnhancedDashboardSummary from 'components/card/dashboard-summary-card';
import { useUser } from 'components/context/auth-provider';
import { useOverview } from 'components/context/overview-provider';
import CardLoader from 'components/loader/card';

import { formatCurrency } from 'lib/formatter';

import data from 'data/currency.json';

import SummaryCard from '../../../components/card/summary-card';
import { Expenses } from './expenses/types';
import { Income } from './income/types';
import { Investments } from './investments/types';
import { Subscriptions } from './subscriptions/types';

export default function Summary() {
	const { user } = useUser();
	const { currency, locale } = user ?? {};
	const { data, loading } = useOverview()!;

	return (
		<div className="ml-1 mr-1 mt-1 sm:ml-4 sm:mr-4 sm:mt-1">
			<h2 className="flex justify-center items-center mb-4 font-bold text-2xl bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent">
				Summary
			</h2>
			{loading ? (
				<CardLoader cards={2} />
			) : data ? (
				<EnhancedDashboardSummary data={data} loading={loading} currency={currency} locale={locale} />
			) : null}
		</div>
	);
}
