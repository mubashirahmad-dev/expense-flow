'use client';

import { useCallback, useMemo } from 'react';

import Add from 'components/add-button';
import { useOverview } from 'components/context/overview-provider';

import { lookup } from 'lib/lookup';

const AddData = () => {
	const { data } = useOverview()!;
	const { mutateExpenses } = data.mutate;

	const expenses = useMemo(() => data.expenses, [data.expenses]);

	const onLookupExpenses = useCallback((name: string) => lookup({ data: expenses, name }), [expenses]);

	if (!data) {
		return null;
	}

	return <Add type="expense" mutate={mutateExpenses} onLookup={onLookupExpenses} />;
};

export default AddData;
