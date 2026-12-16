import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'components/ui/select';

import { useDate } from './context/datepicker-provider';

export default function MonthYearDropdown() {
	const { date, onChange } = useDate();
	const currentYear = new Date().getFullYear();

	// For example, allow a range from (currentYear - 5) to (currentYear + 5)
	const years = Array.from({ length: 11 }, (_, i) => currentYear - 5 + i);
	const months = [
		{ value: '0', label: 'January' },
		{ value: '1', label: 'February' },
		{ value: '2', label: 'March' },
		{ value: '3', label: 'April' },
		{ value: '4', label: 'May' },
		{ value: '5', label: 'June' },
		{ value: '6', label: 'July' },
		{ value: '7', label: 'August' },
		{ value: '8', label: 'September' },
		{ value: '9', label: 'October' },
		{ value: '10', label: 'November' },
		{ value: '11', label: 'December' },
	];

	// Recompute the from/to dates when either month or year changes.
	const handleChange = (newMonth: number, newYear: number) => {
		const from = new Date(newYear, newMonth, 1);
		const to = new Date(newYear, newMonth + 1, 0);
		onChange({ month: newMonth, year: newYear, from, to });
	};

	return (
		<div className="flex items-end gap-2">
			<Select
				value={String(date.month)}
				onValueChange={(selected) => {
					const newMonth = parseInt(selected, 10);
					handleChange(newMonth, date.year);
				}}
			>
				<SelectTrigger className="h-[32px] w-[80px] rounded-bl-none rounded-tl-none !border-border p-2 hover:bg-accent focus:ring-0 focus-visible:!ring-1 focus-visible:!ring-gray-400 dark:bg-muted dark:hover:opacity-[0.8]">
					<SelectValue placeholder="Month" />
				</SelectTrigger>
				<SelectContent className="!border-border" position="popper">
					{months.map((month) => (
						<SelectItem key={month.value} value={month.value}>
							{month.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
			<Select
				value={String(date.year)}
				onValueChange={(selected) => {
					const newYear = parseInt(selected, 10);
					handleChange(date.month, newYear);
				}}
			>
				<SelectTrigger className="h-[32px] w-[65px] rounded-bl-none rounded-tl-none !border-border p-2 hover:bg-accent focus:ring-0 focus-visible:!ring-1 focus-visible:!ring-gray-400 dark:bg-muted dark:hover:opacity-[0.8]">
					<SelectValue placeholder="Year" />
				</SelectTrigger>
				<SelectContent className="!border-border" position="popper">
					{years.map((year) => (
						<SelectItem key={year} value={String(year)}>
							{year}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
}
