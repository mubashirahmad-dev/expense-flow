import { useCallback, useMemo, useState } from 'react';

import { CheckIcon, PlusCircledIcon } from '@radix-ui/react-icons';
import { Column } from '@tanstack/react-table';

import { Badge } from 'components/ui/badge';
import { Button } from 'components/ui/button';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
} from 'components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from 'components/ui/popover';
import { Separator } from 'components/ui/separator';

import { cn } from 'lib/utils';

interface DataTableFacetedFilter<TData, TValue> {
	column?: Column<TData, TValue>;
	title?: string;
	disabled?: boolean;
	onFilter?: (filterData: any) => void;
	options: {
		id: string;
		name: string;
		icon?: React.ComponentType<{ className?: string }>;
		emoji?: string;
	}[];
}

export default function DataTableFacetedFilter<TData, TValue>({
	column,
	disabled,
	title,
	options,
	onFilter,
}: DataTableFacetedFilter<TData, TValue>) {
	const facets = column?.getFacetedUniqueValues();
	const [open, setOpen] = useState(false);

	const columnFilterValue = column?.getFilterValue() as string[] | undefined;

	const selectedValues = useMemo(() => new Set(columnFilterValue || []), [columnFilterValue]);

	const handleSelect = useCallback(
		(optionId: string) => {
			const currentValues = new Set((column?.getFilterValue() as string[]) || []);

			if (currentValues.has(optionId)) {
				currentValues.delete(optionId);
			} else {
				currentValues.clear();
				currentValues.add(optionId);
			}

			const filterValues = Array.from(currentValues);

			column?.setFilterValue(filterValues.length ? filterValues : undefined);

			onFilter?.(filterValues.length ? filterValues : []);
		},
		[column, onFilter]
	);

	const handleClearFilters = useCallback(() => {
		column?.setFilterValue(undefined);
		onFilter?.([]);
		setOpen(false);
	}, [column, onFilter]);

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button
					variant="outline"
					className={`h-10 border border-gray-200 bg-white hover:bg-gradient-to-r hover:from-[#0078A8]/10 hover:to-[#3CAF7C]/10 hover:border-transparent transition-all ${cn(
						{
							'pointer-events-none opacity-50': disabled,
							'max:sm:w-full': selectedValues.size < 1,
						}
					)}`}
				>
					<PlusCircledIcon className="mr-2 h-4 w-4 text-[#0078A8]" />
					{title}
					{selectedValues?.size > 0 && (
						<>
							<Separator orientation="vertical" className="mx-2 h-4" />
							<Badge
								variant="secondary"
								className="rounded-full px-2 py-0.5 font-medium text-sm bg-gradient-to-r from-[#0078A8]/20 to-[#3CAF7C]/20 text-gray-800 lg:hidden"
							>
								{selectedValues.size}
							</Badge>
							<div className="hidden space-x-1 lg:flex">
								{selectedValues.size > 1 ? (
									<Badge
										variant="secondary"
										className="rounded-full px-2 py-0.5 font-medium text-sm bg-gradient-to-r from-[#0078A8]/20 to-[#3CAF7C]/20 text-gray-800"
									>
										{selectedValues.size}
									</Badge>
								) : (
									options
										.filter((option) => selectedValues.has(option.name))
										.map((option) => (
											<Badge
												variant="secondary"
												key={option.name}
												className="whitespace-nowrap rounded-full px-2 py-0.5 font-medium text-sm bg-gradient-to-r from-[#0078A8]/20 to-[#3CAF7C]/20 text-gray-800"
											>
												{option.name}
											</Badge>
										))
								)}
							</div>
						</>
					)}
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-[220px] p-0 shadow-lg rounded-lg border border-gray-200" align="start">
				<Command>
					<CommandInput placeholder={title} className="h-9" />
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
						<CommandGroup>
							{options.map((option) => {
								const isSelected = selectedValues.has(option.name);
								return (
									<CommandItem
										key={option.name}
										onSelect={() => handleSelect(option.name)}
										className={`${isSelected ? 'bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10' : ''} hover:bg-gradient-to-r hover:from-[#0078A8]/5 hover:to-[#3CAF7C]/5`}
									>
										<div
											className={cn(
												'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border',
												isSelected
													? 'border-[#0078A8] bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] text-white'
													: 'border-gray-300 opacity-50 [&_svg]:invisible'
											)}
										>
											<CheckIcon className={cn('h-4 w-4')} />
										</div>
										{option.icon && <option.icon className="mr-2 h-4 w-4 text-gray-500" />}
										{option.emoji && (
											<span title={option.emoji} className="mr-2">
												{option.emoji}
											</span>
										)}
										<span className="text-gray-700">{option.name}</span>
										{facets?.get(option.name) && (
											<span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 font-mono text-xs text-gray-600">
												{facets.get(option.name)}
											</span>
										)}
									</CommandItem>
								);
							})}
						</CommandGroup>
						{selectedValues.size > 0 && (
							<>
								<CommandSeparator />
								<CommandGroup>
									<CommandItem
										onSelect={handleClearFilters}
										className="justify-center text-center hover:bg-gradient-to-r hover:from-[#0078A8]/5 hover:to-[#3CAF7C]/5"
									>
										<span className="text-sm font-medium text-[#0078A8]">Clear filters</span>
									</CommandItem>
								</CommandGroup>
							</>
						)}
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}
