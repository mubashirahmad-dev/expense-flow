'use client';

import Image from 'next/image';

import { useEffect, useMemo, useRef, useState } from 'react';

import { addSubscription, editSubscription } from 'app/app/dashboard/subscriptions/apis';
import { format } from 'date-fns';
import debounce from 'debounce';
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

import { subscriptionCategory } from 'constants/categories';
import { dateFormat, datePattern } from 'constants/date';
import messages, { responses } from 'constants/messages';

const checkUrl = (urlString: string) => {
	let url;
	try {
		url = new URL(urlString);
	} catch (_) {
		return false;
	}
	return url.protocol === 'http:' || url.protocol === 'https:';
};

interface AddSubscriptions {
	show: boolean;
	selected: any;
	onHide: () => void;
	mutate: () => void;
	lookup: (name: string) => void;
}

const initialState = {
	date: '',
	name: '',
	notes: '',
	url: '',
	price: '',
	paid: 'monthly',
};

export default function AddSubscriptions({ show, onHide, mutate, selected, lookup }: AddSubscriptions) {
	const { user } = useUser();

	const todayDate = format(new Date(), dateFormat);
	const [state, setState] = useState<any>({ ...initialState, date: todayDate });
	const [loading, setLoading] = useState(false);
	const [hasValidUrl, setHasValidUrl] = useState(false);
	const inputRef = useRef<any>(null);

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	useEffect(() => setState(selected.id ? selected : { ...initialState, date: todayDate }), [selected, todayDate]);
	useEffect(() => setHasValidUrl(checkUrl(state.url)), [state.url]);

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
				response = await editSubscription(state);
				if (response && response.message === responses.subscription.updated) {
					toast.success(messages.updated);
				} else {
					toast.error(response.message);
					if (response && response.message === responses.subscription.added) {
						toast.success(messages.success);
					} else {
						toast.error(response.message);
					}
				}
			} else {
				response = await addSubscription(state);
			}
			setLoading(false);
			if (mutate) mutate();
			onHide();
			setState({ ...initialState });
		} catch {
			setLoading(false);
			toast.error(messages.error);
		}
	};

	const modalTitle = selected?.id ? 'Edit Subscription' : 'Add Subscription';

	return (
		<Modal someRef={inputRef} show={show} title={modalTitle} onHide={onHide} width="w-full md:max-w-lg">
			<div className="p-1 mb-6">
				<form
					className="grid w-full grid-cols-1 items-center gap-4"
					onSubmit={(event) => {
						event.preventDefault();
						onSubmit();
						if (!selected.id) setState({ ...initialState });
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
								placeholder="Netflix or Amazon Prime"
								maxLength={30}
								required
								ref={inputRef}
								autoFocus
								autoComplete="off"
								onChange={({ target }) => {
									const { value } = target;
									if (value.length) {
										setState({ ...state, name: value });
										if (value.length > 2) onLookup(value);
									} else {
										setState({ ...state, name: '', paid: 'monthly' });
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
								onClick={({ name, paid, url }) => {
									setState({ ...state, name, paid, url, autocomplete: [] });
								}}
								show={Boolean(state.autocomplete?.length)}
							/>
						</div>
						<div>
							<Label className="text-gray-700 font-medium mb-1.5 flex items-center" htmlFor="website">
								Website
								{hasValidUrl && state.url ? (
									<Image
										src={`http://www.google.com/s2/favicons?domain=${state.url}&sz=125`}
										width={15}
										height={15}
										alt={state?.name}
										className="ml-2"
									/>
								) : null}
							</Label>
							<Input
								className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
								id="website"
								type="url"
								inputMode="url"
								pattern="https://.*|http://.*"
								maxLength={30}
								placeholder="https://netflix.com"
								onChange={(event) => setState({ ...state, url: event.target.value })}
								value={state.url}
							/>
						</div>
						<div>
							<Label htmlFor="price" className="text-gray-700 font-medium mb-1.5 block">
								Price
								<span className="ml-2 font-mono text-xs text-[#0078A8]">
									({getCurrencySymbol(user.currency, user.locale)})
								</span>
							</Label>
							<Input
								className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 h-12 px-4 shadow-sm"
								id="price"
								inputMode="decimal"
								type="number"
								placeholder="699"
								required
								min="0"
								step="any"
								onChange={(event) => setState({ ...state, price: event.target.value })}
								value={state.price}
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
						<div className="sm:col-span-2 md:col-span-1">
							<Label htmlFor="paying" className="text-gray-700 font-medium mb-1.5 block">
								Paying
							</Label>
							<select
								id="paying"
								className="flex h-12 w-full rounded-lg border border-gray-300 bg-background px-4 py-2 text-sm shadow-sm focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 focus-visible:outline-none"
								onChange={(event) => {
									setState({ ...state, paid: event.target.value });
								}}
								value={state.paid}
								required
							>
								{Object.keys(subscriptionCategory).map((key) => {
									return (
										<option key={key} value={key}>
											{subscriptionCategory[key].name}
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
							placeholder="Add any additional details about this subscription"
							onChange={(event) => setState({ ...state, notes: event.target.value })}
							value={state.notes}
							maxLength={60}
						/>
						<div className="text-xs text-right text-gray-500 mt-1">{state.notes?.length || 0}/60 characters</div>
					</div>

					<div className="flex gap-3">
						<Button
							type="button"
							variant="outline"
							onClick={onHide}
							className="w-full border-gray-300 text-gray-700 font-medium rounded-lg py-3 h-12 transition-all duration-300 hover:bg-red-500 hover:text-white"
						>
							<X className="h-5 w-3 mr-1" />
							Cancel
						</Button>
						<Button
							disabled={loading}
							className="w-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white font-medium rounded-lg py-2 h-12 transition-all duration-300 hover:transform hover:scale-[1.01] shadow-md"
							type="submit"
						>
							{loading ? (
								<CircleLoader />
							) : (
								<span className="flex items-center">
									{selected?.id ? (
										<>
											<Check className="h-5 w-3 mr-1" />
											Update Subscription
										</>
									) : (
										<>
											<Plus className="h-5 w-3 mr-1" />
											Add Subscription
										</>
									)}
								</span>
							)}
						</Button>
					</div>
				</form>
			</div>
		</Modal>
	);
}
