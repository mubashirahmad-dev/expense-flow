'use client';

import { ColumnDef } from '@tanstack/react-table';

import DataTableColumnHeader from 'components/table/data-table-column-header';

import { formatCurrency } from 'lib/formatter';

export const categoriesColumns: ColumnDef<any>[] = [
	{
		accessorKey: 'name',
		header: () => null,
		cell: () => null,
		enableHiding: true,
	},
	{
		accessorKey: 'category',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Category" />,
		cell: ({ row }) => {
			const category = row.original.category;
			return <div className="">{category}</div>;
		},
		filterFn: (row, id, value) => {
			return value.includes(row.getValue(id));
		},
	},
	{
		accessorKey: 'expected_amount',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Expected" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const user = options.meta?.user;
			const expected_amount = parseFloat(row.getValue('expected_amount'));
			const formatted = formatCurrency({ value: expected_amount, currency: user?.currency, locale: user?.locale });
			return <div className="font-medium tabular-nums">{formatted}</div>;
		},
	},
	{
		accessorKey: 'price',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Actual" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const user = options.meta?.user;
			const price = parseFloat(row.getValue('price'));
			const formatted = formatCurrency({ value: price, currency: user?.currency, locale: user?.locale });
			return <div className="font-medium tabular-nums">{formatted}</div>;
		},
	},
	{
		accessorKey: 'net',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Net" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const user = options.meta?.user;
			const net = parseFloat(row.getValue('net'));
			return (
				<div className={`font-medium tabular-nums ${net >= 0 ? 'text-green-500' : 'text-red-500'}`}>
					{net.toFixed(2)}
				</div>
			);
		},
	},
];

export const incomeGroupColumns: ColumnDef<any>[] = [
	{
		accessorKey: 'name',
		header: () => null,
		cell: () => null,
		enableHiding: true,
	},
	{
		accessorKey: 'category',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Category" />,
		cell: ({ row }) => {
			const category = row.original.category;
			return <div className="">{category}</div>;
		},
		filterFn: (row, id, value) => {
			return value.includes(row.getValue(id));
		},
	},
	{
		accessorKey: 'expected_amount',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Expected" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const user = options.meta?.user;
			const expected_amount = parseFloat(row.getValue('expected_amount'));
			const formatted = formatCurrency({ value: expected_amount, currency: user?.currency, locale: user?.locale });
			return <div className="font-medium tabular-nums">{formatted}</div>;
		},
	},
	{
		accessorKey: 'price',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Actual" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const user = options.meta?.user;
			const price = parseFloat(row.getValue('price'));
			const formatted = formatCurrency({ value: price, currency: user?.currency, locale: user?.locale });
			return <div className="font-medium tabular-nums">{formatted}</div>;
		},
	},
	{
		accessorKey: 'net',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Net" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const user = options.meta?.user;
			const net = parseFloat(row.getValue('net'));
			return (
				<div className={`font-medium tabular-nums ${net >= 0 ? 'text-green-500' : 'text-red-500'}`}>
					{net.toFixed(2)}
				</div>
			);
		},
	},
];

export const investmentColumns: ColumnDef<any>[] = [
	{
		accessorKey: 'name',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
		cell: (props) => {
			const { row } = props;
			const name = row.getValue<string>('name');
			return <div className="font-medium">{name}</div>;
		},
	},
	{
		accessorKey: 'category',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Category" />,
		cell: ({ row }) => {
			const category = row.original.category;
			return <div className="">{category}</div>;
		},
		filterFn: (row, id, value) => {
			return value.includes(row.getValue(id));
		},
	},
	{
		accessorKey: 'totalUnits',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Total Units" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const totalUnits = parseFloat(row.getValue('totalUnits'));
			return <div className="font-medium tabular-nums">{totalUnits.toFixed(4)}</div>;
		},
	},
	{
		accessorKey: 'totalValue',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Total Value" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const totalValue = parseFloat(row.getValue('totalValue'));
			return <div className="font-medium tabular-nums">{totalValue.toFixed(4)}</div>;
		},
	},
	{
		accessorKey: 'avgPrice',
		header: ({ column }) => <DataTableColumnHeader column={column} title="Average Price" />,
		cell: (props) => {
			const {
				row,
				table: { options },
			} = props;
			const avgPrice = parseFloat(row.getValue('avgPrice'));
			return <div className="font-medium tabular-nums">{avgPrice.toFixed(4)}</div>;
		},
	},
];
