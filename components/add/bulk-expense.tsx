'use client';

import { useEffect, useRef, useState } from 'react';

import { addBulkExpenses } from 'app/app/dashboard/expenses/apis';
import { format } from 'date-fns';
import { useCategories } from 'hooks/use-categories';
import { Plus, Save, Trash2, X } from 'lucide-react';

import { useUser } from 'components/context/auth-provider';
import CircleLoader from 'components/loader/circle';
import Modal from 'components/modal';
import { toast } from 'components/toast/toast';
import { Button } from 'components/ui/button';
import { Input } from 'components/ui/input';
import { Label } from 'components/ui/label';

import { getCurrencySymbol } from 'lib/formatter';

import { dateFormat } from 'constants/date';
import messages from 'constants/messages';

import AddCategory from './category';

interface BulkExpenseProps {
	show: boolean;
	onHide: () => void;
	mutate: () => void;
}

interface ExpenseItem {
	category_id: string;
	expected_amount: string;
	id?: string | null;
}

interface BulkResponseEntry {
	index: number;
	id?: string;
	error?: string;
}

interface BulkResponse {
	message: string;
	success: {
		count: number;
		entries: BulkResponseEntry[];
	};
	errors: {
		count: number;
		entries: {
			index: number;
			expense: any;
			error: string;
		}[];
	};
}

const initialExpenseItem: ExpenseItem = {
	category_id: '',
	expected_amount: '',
};

export default function BulkExpense({ show, onHide, mutate }: BulkExpenseProps) {
	const { user } = useUser();
	const todayDate = format(new Date(), 'yyyy-MM-dd');
	const inputRef = useRef<any>(null);

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	const [expenseItems, setExpenseItems] = useState<ExpenseItem[]>([{ ...initialExpenseItem }]);
	const [selectedDate, setSelectedDate] = useState<string>(todayDate);

	const [loading, setLoading] = useState(false);
	const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
	const { categories, loading: loadingCategories, mutate: categoriesMutate } = useCategories('EXPENSE');

	const handleOpenCategoryModal = () => setIsCategoryModalOpen(true);
	const handleCloseCategoryModal = () => setIsCategoryModalOpen(false);

	const handleOuterModalHide = () => {
		if (!isCategoryModalOpen) onHide();
	};

	const handleAddExpenseItem = () => {
		setExpenseItems([...expenseItems, { ...initialExpenseItem }]);
	};

	const handleRemoveExpenseItem = (index: number) => {
		const updatedItems = [...expenseItems];
		updatedItems.splice(index, 1);
		setExpenseItems(updatedItems);
	};

	const updateExpenseItem = (index: number, field: keyof ExpenseItem, value: string) => {
		const updatedItems = [...expenseItems];
		updatedItems[index] = { ...updatedItems[index], [field]: value };
		setExpenseItems(updatedItems);
	};

	const hasEmptyFields = () => {
		return expenseItems.some((item) => !item.category_id || !item.expected_amount);
	};

	const onSubmit = async () => {
		if (hasEmptyFields()) {
			toast.error({ message: 'Please fill in all fields' });
			return;
		}

		try {
			setLoading(true);

			const bulkData = {
				expenses: expenseItems.map((item) => ({
					category_id: item.category_id,
					expected_amount: item.expected_amount,
					price: '0',
					name: categories!.find((cat) => cat.id === item.category_id)?.name || 'Expense',
					paid_via: 'cash',
					date: selectedDate,
					notes: '',
				})),
			};

			const response: BulkResponse = await addBulkExpenses(bulkData);

			if (response) {
				toast.apiResponse(response, 'Budget created successfully');

				if (response.success.count > 0) {
					onHide();
					setExpenseItems([{ ...initialExpenseItem }]);
					setSelectedDate(todayDate);
				}

				if (mutate) mutate();
			} else {
				toast.error({ message: messages.error });
			}

			setLoading(false);
		} catch (error) {
			setLoading(false);
			toast.error({ message: messages.error });
		}
	};

	return (
		<>
			<Modal
				someRef={inputRef}
				show={show}
				title="Add Expense Budget"
				onHide={handleOuterModalHide}
				width="w-full md:max-w-xl"
			>
				<div className="p-1 mb-6">
					<form
						className="grid w-full grid-cols-1 items-center gap-4"
						onSubmit={(event) => {
							event.preventDefault();
							onSubmit();
						}}
					>
						<p className="text-sm text-gray-600 mb-2">Add multiple budget items at once.</p>

						{/* Date Selector */}
						<div className="flex flex-col gap-1">
							<Label className="text-gray-700 font-medium">Budget Date</Label>
							<Input
								type="date"
								value={selectedDate}
								max={todayDate}
								onChange={(e) => setSelectedDate(e.target.value)}
								className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-10 px-3 shadow-sm"
							/>
						</div>

						{/* Table Headers */}
						<div className="grid grid-cols-[1fr,auto] items-center gap-2 mb-2">
							<div className="grid grid-cols-[1.5fr,1fr] gap-4">
								<Label className="text-gray-700 font-medium">Category</Label>
								<Label className="text-gray-700 font-medium">
									Expected Amount ({getCurrencySymbol(user?.currency, user?.locale)})
								</Label>
							</div>
							<div className="w-8"></div>
						</div>

						{/* Expense Rows */}
						{expenseItems.map((item, index) => (
							<div key={index} className="grid grid-cols-[1fr,auto] items-center gap-2">
								<div className="grid grid-cols-[1.5fr,1fr] gap-4">
									<select
										className="flex h-10 w-full rounded-lg border border-gray-300 bg-background px-3 py-2 text-sm shadow-sm focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 focus-visible:outline-none"
										onChange={(e) => updateExpenseItem(index, 'category_id', e.target.value)}
										value={item.category_id}
										required
									>
										{!loadingCategories ? (
											<>
												<option value="">Select Category</option>
												{categories?.map((cat) => (
													<option key={cat.id} value={cat.id}>
														{cat.emoji ? `${cat.emoji} ` : ''}
														{cat.name}
													</option>
												))}
											</>
										) : (
											<option value="">Loading categories...</option>
										)}
									</select>

									<Input
										className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-10 px-3 shadow-sm"
										type="number"
										inputMode="decimal"
										placeholder="199"
										required
										min="0"
										step="any"
										onChange={(e) => updateExpenseItem(index, 'expected_amount', e.target.value)}
										value={item.expected_amount}
									/>
								</div>

								<Button
									type="button"
									variant="ghost"
									size="icon"
									className="w-8 h-8 text-gray-500 hover:text-red-500 hover:bg-red-50"
									onClick={() => expenseItems.length > 1 && handleRemoveExpenseItem(index)}
									disabled={expenseItems.length <= 1}
								>
									<Trash2 className="h-4 w-4" />
								</Button>
							</div>
						))}

						{/* Add New Item Button */}
						<Button
							type="button"
							variant="outline"
							className="mt-2 border-dashed border-gray-300 text-gray-600 hover:bg-gray-50"
							onClick={handleAddExpenseItem}
						>
							<Plus className="h-4 w-4 mr-2" /> Add Another Item
						</Button>

						{/* Add New Category */}
						<div className="flex justify-between items-center mt-2">
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={handleOpenCategoryModal}
								className="text-xs border-gray-300 text-gray-600"
							>
								<Plus className="h-3 w-3 mr-1" /> Add New Category
							</Button>
						</div>

						{/* Form Buttons */}
						<div className="flex gap-3 mt-4">
							<Button
								type="button"
								variant="outline"
								onClick={onHide}
								className="w-full border-gray-300 text-gray-700 font-medium rounded-lg h-12 transition-all duration-300 hover:bg-red-500 hover:text-white"
							>
								<X className="h-5 w-5 mr-2" />
								Cancel
							</Button>
							<Button
								disabled={loading || hasEmptyFields()}
								className="w-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white font-medium rounded-lg h-12 transition-all duration-300 hover:transform hover:scale-[1.01] shadow-md"
								type="submit"
							>
								{loading ? (
									<CircleLoader />
								) : (
									<span className="flex items-center">
										<Save className="h-5 w-5 mr-2" />
										Add Budget
									</span>
								)}
							</Button>
						</div>
					</form>
				</div>
			</Modal>

			<AddCategory
				show={isCategoryModalOpen}
				type="EXPENSE"
				onHide={handleCloseCategoryModal}
				mutate={categoriesMutate}
			/>
		</>
	);
}
