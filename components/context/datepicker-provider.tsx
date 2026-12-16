'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const DatePickerContext = createContext(null);

export const DatePickerProvider = (props: any) => {
	const currentMonth = new Date().getMonth();
	const currentYear = new Date().getFullYear();
	const from = new Date(currentYear, currentMonth, 1);
	const to = new Date(currentYear, currentMonth + 1, 0);

	// Store month and year as separate values
	const [date, setDate] = useState({ from, to, month: currentMonth, year: currentYear });
	const { children, ...others } = props;

	const onChange = useCallback((state: any) => {
		setDate((prev) => ({ ...prev, ...state }));
	}, []);

	const value = useMemo(() => ({ date, onChange }), [date, onChange]);

	return (
		<DatePickerContext.Provider value={value} {...others}>
			{children}
		</DatePickerContext.Provider>
	);
};

export const useDate = () => {
	const context = useContext<any>(DatePickerContext);
	if (context === undefined) {
		throw new Error(`useDate must be used within a DatePickerContext.`);
	}
	return context;
};
