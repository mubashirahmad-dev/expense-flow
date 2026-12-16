'use client';

import { useEffect, useRef, useState } from 'react';

import { addCategory, editCategory } from 'app/app/dashboard/categories/api';
import { X } from 'lucide-react';
import { toast } from 'sonner';

import CircleLoader from 'components/loader/circle';
import Modal from 'components/modal';
import { Button } from 'components/ui/button';
import { Input } from 'components/ui/input';
import { Label } from 'components/ui/label';

import messages from 'constants/messages';

interface AddCategoryProps {
	show: boolean;
	type: string;
	selected?: any;
	onHide: () => void;
	mutate: () => void;
}

const initialState = {
	name: '',
	emoji: '',
	type: 'EXPENSE',
};

export default function AddCategory({ show, type, selected, onHide, mutate }: AddCategoryProps) {
	const [state, setState] = useState({ ...initialState });
	const [loading, setLoading] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	useEffect(() => {
		// When editing, pre-fill the form with selected data; otherwise, reset
		if (selected?.id) {
			setState(selected);
		} else {
			setState({ ...initialState });
		}
	}, [selected]);

	const onSubmit = async () => {
		try {
			setLoading(true);
			const isEditing = Boolean(selected?.id);
			if (isEditing) {
				await editCategory({
					id: selected.id,
					name: state.name,
					type: state.type,
					emoji: state.emoji,
				});
			} else {
				state.type = type;
				await addCategory(state);
			}
			setLoading(false);
			toast.success(isEditing ? messages.updated : messages.success);
			mutate();
			onHide();
			setState({ ...initialState });
		} catch (error: any) {
			setLoading(false);
			toast.error(error.message);
		}
	};

	return (
		<Modal someRef={inputRef} show={show} title={`${selected?.id ? 'Edit' : 'Add'} Category`} onHide={onHide}>
			<div className="sm:flex sm:items-start max-sm:pb-6 mb-44 sm:mb-2">
				<form
					className="grid w-full max-w-md gap-4"
					onSubmit={(event) => {
						event.preventDefault();
						onSubmit();
					}}
				>
					<div>
						<Label htmlFor="name" className="text-gray-700 font-medium mb-1.5 block">
							Name
						</Label>
						<Input
							id="name"
							placeholder="e.g., Grocery, Rent"
							required
							ref={inputRef}
							onChange={(e) => setState({ ...state, name: e.target.value })}
							value={state.name}
							className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 shadow-sm"
						/>
					</div>
					<div>
						<Label htmlFor="emoji" className="text-gray-700 font-medium mb-1.5 block">
							Emoji <span className="text-gray-600 text-sm">(optional)</span>
						</Label>
						<Input
							id="emoji"
							placeholder="e.g., 🍔"
							onChange={(e) => setState({ ...state, emoji: e.target.value })}
							value={state.emoji}
							className="rounded-lg border-gray-300 focus:border-[#0078A8] focus:ring focus:ring-[#3CAF7C]/20 shadow-sm"
						/>
					</div>
					<div className="flex gap-3">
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
							type="submit"
							className="w-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white font-medium rounded-lg h-12 transition-all duration-300 hover:transform hover:scale-[1.01] shadow-md"
						>
							{loading ? <CircleLoader /> : `${selected?.id ? 'Update' : 'Submit'}`}
						</Button>
					</div>
				</form>
			</div>
		</Modal>
	);
}
