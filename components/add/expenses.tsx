'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import { addExpense, editExpense } from 'app/app/dashboard/expenses/apis';
import { format } from 'date-fns';
import debounce from 'debounce';
import { useCategories } from 'hooks/use-categories';
import { useMediaQuery } from 'hooks/use-media-query';
import { Check, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

import AutoCompleteList from 'components/autocomplete-list';
import { useUser } from 'components/context/auth-provider';
import CircleLoader from 'components/loader/circle';
import Modal from 'components/modal';
import { Button } from 'components/ui/button';
import { Input } from 'components/ui/input';
import { Label } from 'components/ui/label';
import { Textarea } from 'components/ui/textarea';

import { getCurrencySymbol } from 'lib/formatter';

import { expensesPay } from 'constants/categories';
import { dateFormat, datePattern } from 'constants/date';
import messages, { responses } from 'constants/messages';

import AddCategory from './category';

interface AddExpenseProps {
	show: boolean;
	selected: any;
	onHide: () => void;
	mutate: () => void;
	lookup: (value: any) => void;
}

const initialState = {
	category_id: '',
	paid_via: 'cash',
	name: '',
	notes: '',
	price: '',
	date: '',
	id: null,
	autocomplete: [],
};

export default function AddExpense({ show, onHide, mutate, selected, lookup }: AddExpenseProps) {
	const { user } = useUser();

	const todayDate = format(new Date(), dateFormat);
	const [state, setState] = useState<any>({ ...initialState, date: todayDate });
	const [loading, setLoading] = useState(false);
	const inputRef = useRef<any>(null);

	const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
	const { categories, loading: loadingCategories, mutate: categoriesMutate } = useCategories('EXPENSE');

	const isDesktop = useMediaQuery('(min-width: 768px)');

	const handleOpenCategoryModal = () => {
		setIsCategoryModalOpen(true);
	};

	const handleCloseCategoryModal = () => {
		setIsCategoryModalOpen(false);
	};

	const handleOuterModalHide = () => {
		if (!isCategoryModalOpen) {
			onHide();
		}
	};

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	useEffect(() => setState(selected?.id ? selected : { ...initialState, date: todayDate }), [selected, todayDate]);

	const onLookup = useMemo(() => {
		const callbackHandler = (value: string) => {
			setState((prev: any) => ({ ...prev, autocomplete: lookup(value) }));
		};

		return debounce(callbackHandler, 500);
	}, [lookup]);

	const onSubmit = async () => {
		try {
			setLoading(true);
			const isEditing = selected?.id;
			let response = null;
			if (isEditing) {
				response = await editExpense(state);
				if (response && response.message === responses.expense.updated) {
					toast.success(messages.updated);
				} else {
					toast.error(response.message);
				}
			} else {
				response = await addExpense(state);
				if (response && response.message === responses.expense.added) {
					toast.success(messages.success);
				} else {
					toast.error(response.message);
				}
			}
			setLoading(false);
			if (mutate) mutate();
			onHide();
			setState({ ...initialState, date: todayDate });
		} catch {
			setLoading(false);
			toast.error(messages.error);
		}
	};

	const modalTitle = selected?.id ? 'Edit Expense' : 'Add Expense';

	return (
		<>
			<Modal someRef={inputRef} show={show} title={modalTitle} onHide={handleOuterModalHide} width="w-full md:max-w-lg">
				<div className="p-1 mb-6">
					<form
						className="grid w-full grid-cols-1 items-center gap-4"
						onSubmit={(event) => {
							event.preventDefault();
							onSubmit();
						}}
					>
						<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-4">
							<div className="relative">
								<Label htmlFor="name" className="text-gray-700 font-medium mb-1.5 block">
									Expense Name
								</Label>
								<Input
									id="name"
									className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
									placeholder="e.g. Groceries, Dinner"
									maxLength={30}
									required
									ref={inputRef}
									autoFocus
									autoComplete="off"
									onChange={({ target }) => {
										const { value } = target;
										if (value.length) {
											setState({ ...state, name: value, autocomplete: [] });
											if (value.length > 2) onLookup(value);
										} else {
											setState({ ...state, name: '', category_id: '', paid_via: 'cash', autocomplete: [] });
										}
									}}
									value={state.name}
								/>
								<AutoCompleteList
									onHide={() => {
										setState({ ...state, autocomplete: [] });
									}}
									data={state.autocomplete}
									searchTerm={state.name.length > 2 ? state.name.toLowerCase() : ''}
									onClick={({ name, category, paid_via }) => {
										setState({ ...state, name, category_id: category, paid_via, autocomplete: [] });
									}}
									show={Boolean(state.autocomplete?.length)}
								/>
							</div>
							<div>
								<Label htmlFor="date" className="text-gray-700 font-medium mb-1.5 block">
									Spent Date
								</Label>
								<Input
									className="appearance-none rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
									id="date"
									type="date"
									required
									pattern={datePattern}
									onChange={(event) => {
										setState({ ...state, date: event.target.value });
									}}
									value={state.date}
								/>
							</div>
							{state.expected_amount > 0 ? (
								<div>
									<Label htmlFor="expected_amount" className="text-gray-700 font-medium mb-1.5 block">
										Expected Amount
										<span className="ml-2 font-mono text-xs text-[#0078A8]">
											({getCurrencySymbol(user?.currency, user?.locale)})
										</span>
									</Label>
									<Input
										className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
										id="expected_amount"
										type="number"
										inputMode="decimal"
										placeholder="199"
										required
										min="0"
										step="any"
										onChange={(event) => setState({ ...state, expected_amount: event.target.value })}
										value={state.expected_amount}
									/>
								</div>
							) : null}
							<div>
								<Label htmlFor="price" className="text-gray-700 font-medium mb-1.5 block">
									Amount
									<span className="ml-2 font-mono text-xs text-[#0078A8]">
										({getCurrencySymbol(user?.currency, user?.locale)})
									</span>
								</Label>
								<Input
									className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
									id="price"
									type="number"
									inputMode="decimal"
									placeholder="199"
									required
									min="0"
									step="any"
									onChange={(event) => setState({ ...state, price: event.target.value })}
									value={state.price}
								/>
							</div>
							<div>
								<div className="">
									<div className="flex justify-between items-center">
										<Label htmlFor="category" className="text-gray-700 font-medium mb-1.5 block">
											Category
										</Label>
										<button
											type="button"
											onClick={handleOpenCategoryModal}
											className="text-xs px-1 mb-1 border border-gray-500 rounded-sm hover:bg-gray-100 flex items-center"
										>
											{isDesktop ? `+ Add Category` : `+`}
										</button>
									</div>
									<select
										id="category"
										className="flex h-12 w-full rounded-lg border border-gray-300 bg-background px-4 py-2 text-sm shadow-sm focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 focus-visible:outline-none"
										onChange={(event) => {
											setState({ ...state, category_id: event.target.value });
										}}
										value={state.category_id}
										required
									>
										{!loadingCategories ? (
											<>
												<option value="">Select Category</option>
												{categories?.map((cat: any) => (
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
								</div>
							</div>
							<div>
								<Label htmlFor="paid" className="text-gray-700 font-medium mb-1.5 block">
									Paid Via
								</Label>
								<select
									id="paid"
									className="flex h-12 w-full rounded-lg border border-gray-300 bg-background px-4 py-2 text-sm shadow-sm focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 focus-visible:outline-none"
									onChange={(event) => {
										setState({ ...state, paid_via: event.target.value });
									}}
									value={state.paid_via}
									required
								>
									{Object.keys(expensesPay).map((key) => {
										return (
											<option key={key} value={key}>
												{expensesPay[key].name}
											</option>
										);
									})}
								</select>
							</div>
						</div>
						<div>
							<Label htmlFor="notes" className="text-gray-700 font-medium mb-1.5 block">
								Notes <span className="text-sm text-gray-500">(optional)</span>
							</Label>
							<Textarea
								id="notes"
								className="mt-1 h-24 rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 resize-none shadow-sm"
								placeholder="Add any additional details about this expense"
								onChange={(event) => setState({ ...state, notes: event.target.value })}
								value={state.notes}
								maxLength={60}
							/>
							<div className="text-xs text-right text-gray-500 mt-1">{state.notes.length}/60 characters</div>
						</div>

						<div className="flex gap-3">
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
								disabled={loading}
								className="w-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white font-medium rounded-lg h-12 transition-all duration-300 hover:transform hover:scale-[1.01] shadow-md"
								type="submit"
							>
								{loading ? (
									<CircleLoader />
								) : (
									<span className="flex items-center">
										{selected?.id ? (
											<>
												<Check className="h-5 w-5 mr-2" />
												Update Expense
											</>
										) : (
											<>
												<Plus className="h-5 w-5 mr-2" />
												Add Expense
											</>
										)}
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
