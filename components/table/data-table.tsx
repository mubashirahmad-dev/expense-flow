'use client';

import { useState } from 'react';

import {
	ColumnFiltersState,
	RowData,
	SortingState,
	VisibilityState,
	flexRender,
	getCoreRowModel,
	getFacetedRowModel,
	getFacetedUniqueValues,
	getFilteredRowModel,
	getSortedRowModel,
	useReactTable,
} from '@tanstack/react-table';
import { User } from 'app/api/user/types';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from 'components/ui/table';

import TableLoader from './data-table-loader';
import DataTableToolbar from './data-table-toolbar';

declare module '@tanstack/react-table' {
	interface TableMeta<TData extends RowData> {
		user: User;
		onDelete: (id: any) => void;
		onEdit: (data: any) => void;
		onChange?: (data: any) => void;
	}
}

type DataTableProps = {
	data: Array<any>;
	columns: Array<any>;
	loading: boolean;
	filter: { name: string; setFilter: (filter: string) => void; onFilter: (categories: any) => void };
	options: { user: User; onDelete: (id: string) => void; onEdit: (data: any) => void; onChange?: (data: any) => void };
	filename: string;
	hideViewOptions?: boolean | undefined;
	categories?: {
		id: string;
		name: string;
		emoji?: string;
		type: string;
	}[];
	onTableInstanceChange?: (table: any) => void;
	search?: boolean;
	searchField?: string;
};

export default function DataTable<TData, TValue>(props: DataTableProps) {
	const {
		data,
		columns,
		loading,
		categories,
		filter,
		options,
		filename,
		hideViewOptions,
		onTableInstanceChange,
		search,
		searchField,
	} = props;
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		onSortingChange: setSorting,
		getSortedRowModel: getSortedRowModel(),
		onColumnFiltersChange: setColumnFilters,
		getFilteredRowModel: getFilteredRowModel(),
		getFacetedRowModel: getFacetedRowModel(),
		getFacetedUniqueValues: getFacetedUniqueValues(),
		onColumnVisibilityChange: setColumnVisibility,
		state: { sorting, columnFilters, columnVisibility },
		meta: options,
	});

	if (onTableInstanceChange) {
		onTableInstanceChange(table);
	}

	return (
		<div className="mb-36">
			<DataTableToolbar
				categories={categories}
				user={options.user}
				filename={filename}
				filter={filter}
				loading={loading}
				table={table}
				hideViewOptions={hideViewOptions}
				search={search}
				searchField={searchField}
			/>
			<div className="rounded-lg border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
				<Table>
					<TableHeader className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5">
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => {
									return (
										<TableHead
											className="bg-gradient-to-r from-[#0078A8]/5 to-[#3CAF7C]/5 text-gray-900 font-medium py-3"
											key={header.id}
										>
											{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
										</TableHead>
									);
								})}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									data-state={row.getIsSelected() && 'selected'}
									className="hover:bg-gradient-to-r hover:from-[#0078A8]/5 hover:to-[#3CAF7C]/5 transition-colors duration-200"
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id} className="py-3 text-gray-700">
											{flexRender(cell.column.columnDef.cell, cell.getContext())}
										</TableCell>
									))}
								</TableRow>
							))
						) : loading && table.getRowModel().rows?.length === 0 ? (
							<TableLoader rows={5} columns={columns.length} />
						) : (
							<TableRow>
								<TableCell colSpan={columns.length} className="h-24 text-center text-gray-600">
									No data
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
