'use client';

import { useCallback, useState } from 'react';

import { useCategories } from 'hooks/use-categories';
import { toast } from 'sonner';

import Add from 'components/add-button';
import { useUser } from 'components/context/auth-provider';
import { useData } from 'components/context/data-provider';
import DeleteModal from 'components/modal/delete-modal';
import { categoriesColumns } from 'components/table/columns';
import DataTable from 'components/table/data-table';
import { useTable } from 'components/table/use-table';

import { lookup } from 'lib/lookup';

import messages, { responses } from 'constants/messages';

import { ExpenseData, deleteExpense } from './apis';
import { columns } from './columns';

export default function ExpenseTable() {
	const [selected, setSelected] = useState({});
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [deleteId, setDeleteId] = useState<string | null>(null);
	const [activeTab, setActiveTab] = useState('transactions');

	const { data, loading, mutate: mutateData } = useData();
	const { user, mutate: userMutate } = useUser();
	const { categories } = useCategories('EXPENSE');

	const {
		selectedCategory,
		setSelectedCategory,
		tableInstance,
		setTableInstance,
		handleFilter,
		filteredData,
		groupedData,
	} = useTable(data);

	const openDeleteModal = useCallback((id: string) => {
		setDeleteId(id);
		setShowDeleteModal(true);
	}, []);

	const mutate = useCallback(async () => {
		mutateData.mutateExpenses();
		userMutate();
	}, [userMutate, mutateData]);

	const onDelete = useCallback(async () => {
		if (deleteId) {
			try {
				const response = await deleteExpense(deleteId);
				if (response.message === responses.expense.deleted) {
					toast.success(messages.deleted);
					mutate();
				} else {
					console.error('response :', response);
					toast.error(messages.error);
				}
			} catch {
				toast.error(messages.error);
			}
		}
		setShowDeleteModal(false);
		setDeleteId(null);
	}, [deleteId, mutate]);

	const onEdit = useCallback((data: ExpenseData | any) => {
		setSelected(data);
	}, []);

	const onHide = useCallback(() => {
		setSelected({});
	}, []);

	const onLookup = useCallback((name: string) => lookup({ data: data.expenses, name }), [data.expenses]);

	return (
		<div className="m-1 sm:m-4">
			{/* Unified Tab Navigation for both mobile and desktop */}
			<div className="mb-4 mt-4 sm:mt-1">
				<div className="flex sm:w-72 rounded-lg overflow-hidden border border-gray-200 shadow-sm">
					<button
						className={`flex-1 py-3 text-center font-medium transition-colors ${
							activeTab === 'summary'
								? 'bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] text-white'
								: 'bg-gray-50 text-gray-700 hover:bg-gray-100'
						}`}
						onClick={() => setActiveTab('summary')}
					>
						<span className="flex items-center justify-center gap-2">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M3 3v18h18" />
								<path d="M18 17V9" />
								<path d="M13 17V5" />
								<path d="M8 17v-3" />
							</svg>
							Summary
						</span>
					</button>
					<button
						className={`flex-1 py-3 text-center font-medium transition-colors ${
							activeTab === 'transactions'
								? 'bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] text-white'
								: 'bg-gray-50 text-gray-700 hover:bg-gray-100'
						}`}
						onClick={() => setActiveTab('transactions')}
					>
						<span className="flex items-center justify-center gap-2">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<rect x="3" y="4" width="18" height="16" rx="2" />
								<line x1="3" y1="10" x2="21" y2="10" />
								<line x1="7" y1="4" x2="7" y2="10" />
								<line x1="17" y1="4" x2="17" y2="10" />
							</svg>
							Transactions
						</span>
					</button>
				</div>
			</div>

			{/* Responsive layout adjusting to screen size */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{/* Summary View - Full width on mobile, 1/3 width on desktop when active */}
				{activeTab === 'summary' && (
					<div
						className={`bg-white rounded-lg shadow-md p-4 ${activeTab === 'summary' ? 'col-span-full md:col-span-full' : 'hidden'}`}
					>
						<div className="mb-4">
							<h2 className="text-xl font-bold text-gray-800">Summary Expenses</h2>
							<p className="text-sm text-gray-500">Categorized expense totals</p>
						</div>
						<div className="overflow-x-auto">
							<DataTable
								key={`grouped-table-${selectedCategory}`}
								onTableInstanceChange={setTableInstance}
								options={{ user, onDelete: openDeleteModal, onEdit }}
								filter={{
									name: selectedCategory,
									setFilter: setSelectedCategory,
									onFilter: handleFilter,
								}}
								columns={categoriesColumns}
								data={groupedData.expenses!}
								loading={loading}
								filename="Expense Summary"
								hideViewOptions={true}
								search={false}
							/>
						</div>
					</div>
				)}

				{/* Transactions View - Full width on mobile, full width on desktop when active */}
				{activeTab === 'transactions' && (
					<div
						className={`bg-white rounded-lg shadow-md p-4 ${activeTab === 'transactions' ? 'col-span-full' : 'hidden'}`}
					>
						<div className="mb-4">
							<h2 className="text-xl font-bold text-gray-800">Expense Transactions</h2>
							<p className="text-sm text-gray-500">View, add, edit, and delete individual expenses</p>
						</div>
						<div className="overflow-x-auto">
							<DataTable
								key={`filtered-table-${selectedCategory}`}
								onTableInstanceChange={setTableInstance}
								options={{ user, onDelete: openDeleteModal, onEdit }}
								filter={{
									name: selectedCategory,
									setFilter: setSelectedCategory,
									onFilter: handleFilter,
								}}
								columns={columns}
								data={filteredData.expenses!}
								loading={loading}
								filename="Expense Detail"
								categories={categories}
							/>
						</div>
					</div>
				)}
			</div>

			<div className="fixed bottom-4 right-4 flex flex-col items-end space-y-1">
				<Add
					onHide={onHide}
					onLookup={onLookup}
					selected={selected}
					mutate={mutate}
					type="expense"
					fixedPosition={false}
				/>
				<Add onHide={onHide} onLookup={onLookup} mutate={mutate} type="budget" fixedPosition={false} />
			</div>
			<DeleteModal
				title="Expense"
				show={showDeleteModal}
				onHide={() => setShowDeleteModal(false)}
				onDelete={onDelete}
			/>
		</div>
	);
}
