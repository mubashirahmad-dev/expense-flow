import { useCallback, useEffect, useMemo, useState } from 'react';

export interface TableItem {
	category: string;
	price: string | number;
	[key: string]: any;
}

export interface DataType {
	data: any[];
	income?: any[];
	expenses?: any[];
	investments?: any[];
	[key: string]: any;
}

export function useTable(data: DataType) {
	const [selectedCategory, setSelectedCategory] = useState<string>('');
	const [tableInstance, setTableInstance] = useState<any>(null);

	// Memoized filter handler with defensive checks
	const handleFilter = useCallback(
		(filterValues: string[]) => {
			if (!Array.isArray(filterValues)) {
				console.warn('filterValues should be an array');
				return;
			}

			setSelectedCategory(filterValues[0] || '');

			if (tableInstance) {
				const categoryColumn = tableInstance.getColumn?.('category');
				if (categoryColumn?.setFilterValue) {
					categoryColumn.setFilterValue(filterValues.length ? filterValues : undefined);
				}
			}
		},
		[tableInstance]
	);

	useEffect(() => {
		if (!tableInstance) return;

		const categoryColumn = tableInstance.getColumn?.('category');
		if (!categoryColumn?.setFilterValue) return;

		const currentFilterValue = categoryColumn.getFilterValue?.();
		const shouldBeArray = selectedCategory ? [selectedCategory] : undefined;

		if (JSON.stringify(currentFilterValue) !== JSON.stringify(shouldBeArray)) {
			categoryColumn.setFilterValue(shouldBeArray);
		}
	}, [selectedCategory, tableInstance]);

	const filteredData = useMemo(() => {
		if (!selectedCategory) return data;

		const result = { ...data };

		if (Array.isArray(data.income)) {
			result.income = data.income.filter((item) => item && item.category === selectedCategory);
		}

		if (Array.isArray(data.expenses)) {
			result.expenses = data.expenses.filter((item) => item && item.category === selectedCategory);
		}

		if (Array.isArray(data.investments)) {
			result.investments = data.investments.filter((item) => item && item.category === selectedCategory);
		}

		return result;
	}, [data, selectedCategory]);

	const groupedData = useMemo(() => {
		const result = { ...data };

		if (Array.isArray(data.income)) {
			const groupedIncome = data.income.reduce((acc: any, income: any) => {
				if (!income || (selectedCategory && income.category !== selectedCategory)) {
					return acc;
				}

				const category = income.category;
				if (!category) return acc;

				const priceNumber = typeof income.price === 'number' ? income.price : parseFloat(income.price || '0') || 0;

				const expectedAmountNumber =
					typeof income.expected_amount === 'number'
						? income.expected_amount
						: parseFloat(income.expected_amount || '0') || 0;

				if (!acc[category]) {
					acc[category] = {
						...income,
						price: priceNumber,
						expected_amount: expectedAmountNumber,
						net: priceNumber - expectedAmountNumber,
					};
				} else {
					const newPrice = acc[category].price + priceNumber;
					const newExpected = acc[category].expected_amount + expectedAmountNumber;
					acc[category] = {
						...income,
						price: newPrice,
						expected_amount: newExpected,
						net: newPrice - newExpected,
					};
				}
				return acc;
			}, {});

			result.income = Object.values(groupedIncome);
		}

		if (Array.isArray(data.expenses)) {
			const groupedExpenses = data.expenses.reduce((acc: any, expense: any) => {
				if (!expense || (selectedCategory && expense.category !== selectedCategory)) {
					return acc;
				}

				const category = expense.category;
				if (!category) return acc;

				const priceNumber = typeof expense.price === 'number' ? expense.price : parseFloat(expense.price || '0') || 0;

				const expectedAmountNumber =
					typeof expense.expected_amount === 'number'
						? expense.expected_amount
						: parseFloat(expense.expected_amount || '0') || 0;

				const netAmount = expectedAmountNumber - priceNumber;

				if (!acc[category]) {
					acc[category] = { ...expense, price: priceNumber, expected_amount: expectedAmountNumber, net: netAmount };
				} else {
					const newPrice = acc[category].price + priceNumber;
					const newExpected = acc[category].expected_amount + expectedAmountNumber;
					acc[category] = {
						...expense,
						price: newPrice,
						expected_amount: newExpected,
						net: newExpected - newPrice,
					};
				}
				return acc;
			}, {});

			result.expenses = Object.values(groupedExpenses);
		}

		if (Array.isArray(data.investments)) {
			const groupedInvestments = data.investments.reduce((acc: any, investment: any) => {
				if (!investment || (selectedCategory && investment.category !== selectedCategory)) {
					return acc;
				}

				const category = investment.category;
				if (!category) return acc;

				const priceNumber =
					typeof investment.price === 'number' ? investment.price : parseFloat(investment.price || '0') || 0;

				const units =
					typeof investment.units === 'number' ? investment.units : parseFloat(investment.units || '0') || 0;

				if (isNaN(priceNumber) || isNaN(units) || units <= 0) {
					console.warn(`Skipping investment with invalid price or units: ${JSON.stringify(investment)}`);
					return acc;
				}

				const totalValue = priceNumber * units;

				if (!acc[category]) {
					acc[category] = {
						...investment,
						price: priceNumber,
						units: units,
						totalValue: totalValue,
						totalUnits: units,
						avgPrice: priceNumber,
					};
				} else {
					const existingEntry = acc[category];

					const newTotalUnits = existingEntry.totalUnits + units;
					const newTotalValue = existingEntry.totalValue + totalValue;

					const newAvgPrice = newTotalUnits > 0 ? newTotalValue / newTotalUnits : existingEntry.avgPrice;

					acc[category] = {
						...existingEntry,
						totalUnits: newTotalUnits,
						totalValue: newTotalValue,
						avgPrice: newAvgPrice,
						price: newAvgPrice,
					};
				}

				return acc;
			}, {});

			result.investments = Object.values(groupedInvestments).map((investment: any) => {
				return {
					...investment,
					price: typeof investment.avgPrice === 'number' ? Number(investment.avgPrice.toFixed(2)) : investment.avgPrice,
					totalValue:
						typeof investment.totalValue === 'number'
							? Number(investment.totalValue.toFixed(2))
							: investment.totalValue,
				};
			});
		}

		return result;
	}, [data, selectedCategory]);

	return {
		selectedCategory,
		setSelectedCategory,
		tableInstance,
		setTableInstance,
		handleFilter,
		filteredData,
		groupedData,
	};
}
