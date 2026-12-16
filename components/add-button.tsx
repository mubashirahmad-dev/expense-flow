'use client';

import React, { useCallback, useEffect, useState } from 'react';

import { PlusIcon } from 'lucide-react';
import { useHotkeys } from 'react-hotkeys-hook';

import { Tooltip, TooltipContent, TooltipTrigger } from 'components/ui/tooltip';

import shortcuts from 'constants/shortcuts';

import BulkExpense from './add/bulk-expense';
import AddCategory from './add/category';
import AddExpense from './add/expenses';
import AddIncome from './add/income';
import AddInvestments from './add/investments';
import AddSubscriptions from './add/subscriptions';
import { Button } from './ui/button';

type TypeProps = 'expense' | 'budget' | 'income' | 'investment' | 'subscription' | 'category';

const openShortcutKey = Object.values(shortcuts.modal.open.shortcut);

type AddProps = {
	mutate?: any;
	type: TypeProps;
	subType?: string;
	icon?: any;
	selected?: any;
	onHide?: () => void;
	onLookup?: (name: string) => void;
	// New optional prop to toggle fixed positioning
	fixedPosition?: boolean;
};

const options = {
	keyup: true,
};

const componentMap: { [key in TypeProps]: React.ComponentType<any> } = {
	expense: AddExpense,
	budget: BulkExpense,
	income: AddIncome,
	investment: AddInvestments,
	subscription: AddSubscriptions,
	category: AddCategory,
};

export default function Add({
	mutate,
	type,
	subType,
	icon,
	selected = {},
	onHide,
	onLookup,
	fixedPosition = true,
}: AddProps) {
	const [show, setShow] = useState(false);
	useHotkeys(openShortcutKey, () => setShow(true), options);

	useEffect(() => {
		if (selected?.id) {
			setShow(true);
		}
	}, [selected.id]);

	const handleShow = useCallback(() => {
		setShow((prevShow) => !prevShow);
	}, []);

	const handleHide = useCallback(() => {
		setShow(false);
		onHide?.();
	}, [onHide]);

	// Determine the button's classes based on fixedPosition prop with updated styling
	const buttonClasses = fixedPosition
		? 'z-100 fixed bottom-[20px] right-[20px] flex items-center justify-between rounded-lg bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] p-[12px] text-sm font-medium shadow-lg transition-all duration-300 hover:transform hover:scale-[1.02] m-5'
		: 'z-100 flex items-center justify-between w-40 p-[12px] text-sm font-medium bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-[1.02] rounded-lg mr-5';

	const SpecificAddComponent = componentMap[type];

	return (
		<>
			{type === 'category' ? (
				<Tooltip>
					<TooltipTrigger asChild>
						<Button className={buttonClasses} onClick={handleShow}>
							{icon ? icon : <PlusIcon className="mr-2 h-5 w-5 text-white" />}
						</Button>
					</TooltipTrigger>
					<TooltipContent side="left" className="bg-white shadow-lg rounded-lg border border-gray-200 p-2 w-auto">
						<p className="text-gray-700">
							{shortcuts.modal.open.text} {type}
							<span className="font-mono text-md text-[#0078A8] font-semibold gap-3">
								({shortcuts.modal.open.shortcut})
							</span>
						</p>
					</TooltipContent>
				</Tooltip>
			) : (
				<Tooltip>
					<TooltipTrigger asChild>
						<Button className={buttonClasses} onClick={handleShow}>
							{icon ? icon : <PlusIcon className="mr-2 h-5 w-5 text-white" />}
							<span className="text-white font-medium">{`Add ${type}`}</span>
						</Button>
					</TooltipTrigger>
					<TooltipContent side="left" className="bg-white shadow-lg rounded-lg border border-gray-200 p-2 w-auto">
						<p className="text-gray-700">
							{shortcuts.modal.open.text} {type}
							<span className="font-mono text-md text-[#0078A8] font-semibold gap-3">
								({shortcuts.modal.open.shortcut})
							</span>
						</p>
					</TooltipContent>
				</Tooltip>
			)}
			{SpecificAddComponent ? (
				<SpecificAddComponent
					show={show}
					onHide={handleHide}
					mutate={mutate}
					selected={selected}
					lookup={onLookup}
					type={subType}
				/>
			) : null}
		</>
	);
}
