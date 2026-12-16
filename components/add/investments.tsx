'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import { addInvestment, editInvestment } from 'app/app/dashboard/investments/apis';
import { format } from 'date-fns';
import debounce from 'debounce';
import { useCategories } from 'hooks/use-categories';
import { useMediaQuery } from 'hooks/use-media-query';
import { Check, Plus, RefreshCw, X } from 'lucide-react';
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

import { dateFormat, datePattern } from 'constants/date';
import messages, { responses } from 'constants/messages';

import AddCategory from './category';

interface AddInvestments {
	show: boolean;
	selected: any;
	onHide: () => void;
	mutate: () => void;
	lookup: (value: any) => void;
}

const initialState = {
	category_id: '',
	date: '',
	name: '',
	notes: '',
	price: '',
	units: '',
	total_paid: '',
	autocomplete: [],
};

export default function AddInvestments({ show, onHide, mutate, selected, lookup }: AddInvestments) {
	const { user } = useUser();

	const todayDate = format(new Date(), dateFormat);
	const [state, setState] = useState<any>({ ...initialState, date: todayDate });
	const [loading, setLoading] = useState(false);
	const [priceInputMode, setPriceInputMode] = useState<'units' | 'total'>('units');
	const inputRef = useRef<any>(null);

	const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
	const { categories, loading: loadingCategories, mutate: categoriesMutate } = useCategories('INVESTMENT');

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

	useEffect(() => {
		setPriceInputMode('units');

		if (selected.id) {
			const updatedSelected = { ...selected };
			if (updatedSelected.total_paid) {
				const calculatedUnits = Number(updatedSelected.total_paid) / Number(updatedSelected.price);
				updatedSelected.units = calculatedUnits.toString();
				delete updatedSelected.total_paid;
			}

			setState(updatedSelected);
		} else {
			setState({ ...initialState, date: todayDate });
		}
	}, [selected, todayDate]);

	const onLookup = useMemo(() => {
		const callbackHandler = (value: string) => {
			setState((prev: any) => ({ ...prev, autocomplete: lookup(value) }));
		};
		return debounce(callbackHandler, 500);
	}, [lookup]);

	const handlePriceInputToggle = () => {
		if (priceInputMode === 'units') {
			const totalPaid = state.price && state.units ? (Number(state.price) * Number(state.units)).toString() : '';
			setState((prev: any) => ({
				...prev,
				total_paid: totalPaid,
			}));
			setPriceInputMode('total');
		} else {
			const calculatedUnits =
				state.total_paid && state.price ? (Number(state.total_paid) / Number(state.price)).toString() : '';
			setState((prev: any) => ({
				...prev,
				units: calculatedUnits,
			}));
			setPriceInputMode('units');
		}
	};

	const onSubmit = async () => {
		try {
			setLoading(true);
			const isEditing = Boolean(selected?.id);
			const submissionData = { ...state };

			if (priceInputMode === 'total' && submissionData.total_paid && submissionData.price) {
				submissionData.units = (Number(submissionData.total_paid) / Number(submissionData.price)).toFixed(4).toString();
				delete submissionData.total_paid;
			} else {
				delete submissionData.total_paid;
			}

			delete submissionData.autocomplete;
			let response = null;

			if (isEditing) {
				response = await editInvestment(submissionData);
				if (response && response.message === responses.investment.updated) {
					toast.success(messages.updated);
				} else {
					toast.error(response.message);
				}
			} else {
				response = await addInvestment(submissionData);
				if (response && response.message === responses.investment.added) {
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

	const modalTitle = selected?.id ? 'Edit Investment' : 'Add Investment';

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
						<div className="grid grid-cols-2 sm:grid-cols-1 md:grid-cols-1 gap-4">
							<div className="relative">
								<Label htmlFor="name" className="text-gray-700 font-medium mb-1.5 block">
									Name
								</Label>
								<Input
									id="name"
									className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
									placeholder="$BTC or $GOLD"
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
											setState({ ...state, name: '', category_id: '', autocomplete: [] });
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
									onClick={({ name, category }) => {
										setState({ ...state, name, category_id: category, autocomplete: [] });
									}}
									show={Boolean(state.autocomplete?.length)}
								/>
							</div>
							<div>
								<Label htmlFor="date" className="text-gray-700 font-medium mb-1.5 block">
									Bought Date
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
							{priceInputMode === 'units' ? (
								<>
									<div>
										<div className="flex justify-between items-center">
											<Label htmlFor="price" className="text-gray-700 font-medium mb-1.5 block">
												Stock Price
												<span className="sm:ml-2 font-mono text-xs text-[#0078A8]">
													({getCurrencySymbol(user.currency, user.locale)})
												</span>
											</Label>
											<button
												type="button"
												onClick={handlePriceInputToggle}
												className="text-xs px-1 mb-1 border border-gray-500 rounded-sm hover:bg-gray-100 flex items-center"
											>
												<RefreshCw className="h-3 w-3 mr-1" />
												Paid
											</button>
										</div>
										<Input
											className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
											id="price"
											inputMode="decimal"
											type="number"
											placeholder="1000"
											required
											min="0"
											step="any"
											onChange={(event) => setState({ ...state, price: event.target.value })}
											value={state.price}
										/>
									</div>
									<div>
										<div className="flex justify-between items-center">
											<Label htmlFor="units" className="text-gray-700 font-medium mb-2 block">
												Units
											</Label>
										</div>
										<Input
											className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
											id="units"
											type="number"
											inputMode="decimal"
											placeholder="10"
											required
											min="0"
											step="any"
											onChange={(event) => setState({ ...state, units: event.target.value })}
											value={state.units}
										/>
									</div>
								</>
							) : (
								<>
									<div>
										<div className="flex justify-between items-center">
											<Label htmlFor="price" className="text-gray-700 font-medium mb-1.5 block">
												Stock Price
												<span className="sm:ml-2 font-mono text-xs text-[#0078A8]">
													({getCurrencySymbol(user.currency, user.locale)})
												</span>
											</Label>
											<button
												type="button"
												onClick={handlePriceInputToggle}
												className="text-xs px-1 mb-1 border border-gray-500 rounded-sm hover:bg-gray-100 flex items-center"
											>
												<RefreshCw className="h-3 w-3 mr-1" />
												Units
											</button>
										</div>
										<Input
											className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
											id="price"
											inputMode="decimal"
											type="number"
											placeholder="1000"
											required
											min="0"
											step="any"
											onChange={(event) => setState({ ...state, price: event.target.value })}
											value={state.price}
										/>
									</div>
									<div>
										<div className="flex justify-between items-center">
											<Label htmlFor="total_paid" className="text-gray-700 font-medium mb-1.5 block">
												Total Paid
												<span className="ml-2 font-mono text-xs text-[#0078A8]">
													({getCurrencySymbol(user.currency, user.locale)})
												</span>
											</Label>
										</div>
										<Input
											className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
											id="total_paid"
											type="number"
											inputMode="decimal"
											placeholder="10000"
											required
											min="0"
											step="any"
											onChange={(event) => setState({ ...state, total_paid: event.target.value })}
											value={state.total_paid}
										/>
									</div>
								</>
							)}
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
							<Label htmlFor="notes" className="text-gray-700 font-medium mb-1.5 block">
								Notes <span className="text-sm text-gray-500">(optional)</span>
							</Label>
							<Textarea
								id="notes"
								className="mt-1 h-24 rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 resize-none shadow-sm"
								placeholder="Add any additional details about this investment"
								onChange={(event) => setState({ ...state, notes: event.target.value })}
								value={state.notes}
								maxLength={60}
							/>
							<div className="text-xs text-right text-gray-500 mt-1">{state.notes.length}/60 characters</div>
						</div>

						<div className="mt-4 flex gap-3">
							<Button
								type="button"
								variant="outline"
								onClick={onHide}
								className="w-full border-gray-300 text-gray-700 font-medium rounded-lg py-3 h-12 transition-all duration-300 hover:bg-red-500 hover:text-white"
							>
								<X className="h-5 w-5 mr-2" />
								Cancel
							</Button>
							<Button
								disabled={loading}
								className="w-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white font-medium rounded-lg py-3 h-12 transition-all duration-300 hover:transform hover:scale-[1.01] shadow-md"
								type="submit"
							>
								{loading ? (
									<CircleLoader />
								) : (
									<span className="flex items-center">
										{selected?.id ? (
											<>
												<Check className="h-5 w-5 mr-2" />
												Update Investment
											</>
										) : (
											<>
												<Plus className="h-5 w-5 mr-2" />
												Add Investment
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
				type="INVESTMENT"
				onHide={handleCloseCategoryModal}
				mutate={categoriesMutate}
			/>
		</>
	);
}
