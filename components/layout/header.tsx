'use client';

import { useCallback, useMemo } from 'react';

import { useSidebar } from 'components/context/sidebar-provider';
import { Button } from 'components/ui/button';
import { Separator } from 'components/ui/separator';

import { cn } from 'lib/utils';

import DatePicker from '../datepicker';

// import Feedback from '../feedback';

const MenuIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="currentColor"
		aria-hidden="true"
		className="text-primary m-auto h-6 w-6 bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text"
	>
		<title>Open menu</title>
		<path
			fillRule="evenodd"
			d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z"
			clipRule="evenodd"
		></path>
	</svg>
);

interface LayoutHeaderProps {
	title: string;
	hasDatePicker?: boolean;
}

export default function LayoutHeader({ title, hasDatePicker = false }: LayoutHeaderProps) {
	const { show, setShow } = useSidebar();

	const containerClassNames = useMemo(
		() =>
			cn(
				'flex justify-between p-2 pl-2 pr-2 sm:p-3 sm:pl-4 sm:pr-4 text-gray-900 dark:text-gray-200',
				hasDatePicker ? 'flex-row sm:flex-row' : 'flex-row items-center'
			),
		[hasDatePicker]
	);

	const titleClassNames = useMemo(
		() =>
			cn(
				'bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] bg-clip-text text-transparent text-xl sm:text-2xl font-extrabold capitalize leading-snug tracking-tight',
				hasDatePicker ? 'mb-2 sm:mb-0' : ''
			),
		[hasDatePicker]
	);

	const handleShow = useCallback(() => {
		setShow((prevShow: boolean) => !prevShow);
	}, [setShow]);

	return (
		<div className="sm:ml-4 sm:mr-4">
			<div className={containerClassNames}>
				<div className="flex items-center">
					<Button
						className="mr-2 p-1 sm:hidden hover:bg-gradient-to-r hover:from-[#0078A8]/10 hover:to-[#3CAF7C]/10 transition-all duration-300 rounded-lg"
						onClick={handleShow}
						variant={'ghost'}
					>
						<MenuIcon />
					</Button>
					<div className="flex flex-col">
						<h2 className={titleClassNames}>{title}</h2>
						<div className="hidden sm:block h-1 w-12 rounded-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] mt-1"></div>
					</div>
				</div>
				<div className="flex sm:mt-0">
					{hasDatePicker ? (
						<div className="date-picker mr-0 flex w-full items-center justify-end sm:mr-4 max-sm:mt-1">
							<span className="mr-2 font-semibold md:inline-block text-xs text-gray-700">Filter:</span>
							<DatePicker />
						</div>
					) : null}
				</div>
			</div>
			<Separator className="h-[2px] bg-gradient-to-r from-[#0078A8]/30 via-[#f5f9ff] to-[#3CAF7C]/30" />
		</div>
	);
}
