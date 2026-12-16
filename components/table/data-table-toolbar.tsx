'use client';

import { Cross2Icon } from '@radix-ui/react-icons';
import { Table } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Download } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from 'components/ui/button';
import { Input } from 'components/ui/input';

import { exportTableToCsv } from 'lib/export';
import { formatDate } from 'lib/formatter';

import { dateFormat } from 'constants/date';
import messages from 'constants/messages';

import DataTableFacetedFilter from './data-table-faceted-filter';
import DataTableViewOptions from './data-table-view-options';

interface DataTableToolbarProps<TData> {
	table: Table<TData>;
	className?: String;
	loading: boolean;
	hideViewOptions?: boolean | undefined;
	search?: boolean;
	searchField?: string;
	user: { locale: string; currency: string; isPremium: boolean };
	filter: { name: string; setFilter: (filter: string) => void; onFilter?: (filterData: any) => void };
	filename: string;
	categories?: { id: string; name: string; icon?: React.ComponentType<{ className?: string }> }[];
}

export default function DataTableToolbar<TData>(props: DataTableToolbarProps<TData>) {
	const {
		table,
		className,
		loading,
		categories,
		filter,
		user,
		filename,
		hideViewOptions = false,
		search = true,
		searchField,
	} = props;
	const isFiltered = table.getState().columnFilters.length > 0;

	const resetFilters = () => {
		const categoryColumn = table?.getColumn('category');
		if (categoryColumn) {
			categoryColumn.setFilterValue(undefined);
		}
		filter.onFilter?.([]);
		table.resetColumnFilters();
	};

	return (
		<div className={`mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row ${className}`}>
			<div className="flex w-full flex-1 items-center gap-3 sm:mb-0">
				{search ? (
					<Input
						disabled={loading}
						placeholder="Filter by name"
						value={(table.getColumn(`${searchField ? searchField : 'name'}`)?.getFilterValue() as string) ?? ''}
						onChange={(event) =>
							table.getColumn(`${searchField ? searchField : 'name'}`)?.setFilterValue(event.target.value)
						}
						className="h-10 w-full border-gray-200 focus:border-[#0078A8] focus:ring-[#3CAF7C]/20 sm:w-[220px] md:w-[300px]"
					/>
				) : null}
				{categories?.length && table.getColumn('category') ? (
					<DataTableFacetedFilter
						disabled={loading}
						column={table.getColumn('category')}
						title="Category"
						onFilter={filter.onFilter}
						options={categories}
					/>
				) : null}

				{isFiltered && (
					<Button
						variant="outline"
						onClick={resetFilters}
						className="h-10 px-3 text-gray-700 border-gray-200 hover:bg-gradient-to-r hover:from-[#0078A8]/10 hover:to-[#3CAF7C]/10 hover:border-transparent transition-all"
					>
						Reset
						<Cross2Icon className="ml-2 h-4 w-4" />
					</Button>
				)}
			</div>
			<div className={`${loading ? 'pointer-events-none opacity-50' : ''} grid w-full grid-flow-col gap-3 sm:w-auto`}>
				{hideViewOptions ? null : (
					<>
						<DataTableViewOptions table={table} />
						<Button
							variant="outline"
							onClick={() => {
								toast.info(messages.export);
								exportTableToCsv(
									`${filename} ${formatDate({ date: format(new Date(), dateFormat), locale: user.locale })}.csv`
								);
							}}
							size="sm"
							className="bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white hover:text-white border-none h-10 px-4 text-sm font-medium transition-all duration-300"
						>
							<Download className="mr-2 h-4 w-4" />
							Export
						</Button>
					</>
				)}
			</div>
		</div>
	);
}
