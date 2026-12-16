'use client';

import Link from 'next/link';

import { Tooltip, TooltipContent, TooltipTrigger } from 'components/ui/tooltip';

type SidebarLinkProps = {
	href: string;
	name?: string;
	children: any;
	active?: boolean;
	className?: string;
	shortcut?: string;
	onClick?: () => void;
};

export default function SidebarLink({
	href,
	name = '',
	children,
	active,
	className = '',
	shortcut,
	onClick,
}: SidebarLinkProps) {
	return (
		<>
			{shortcut ? (
				<Tooltip>
					<TooltipTrigger asChild>
						<Link
							onClick={() => {
								if (onClick) onClick();
							}}
							href={href}
							className={`mt-1.5 flex items-center justify-center rounded-lg p-2 tracking-wide text-white transition-all duration-300 hover:bg-white/10 hover:transform hover:scale-[1.02] text:md sm:text-xl ${
								active ? 'bg-white/20' : ''
							} ${className}`}
						>
							{children}
						</Link>
					</TooltipTrigger>
					<TooltipContent side="right" className="bg-white text-gray-900 shadow-lg text-md">
						{name}
						<kbd className="border-gray ml-[6px] inline-flex h-[38px] w-[38px] items-center justify-center rounded-[4px] border-[1px] border-gray-400 font-semibold uppercase">
							{shortcut}
						</kbd>
					</TooltipContent>
				</Tooltip>
			) : (
				<Link
					onClick={() => {
						if (onClick) onClick();
					}}
					href={href}
					className={`flex items-center rounded-lg p-2 tracking-wide text-white transition-all duration-300 hover:bg-white/10 hover:transform hover:scale-[1.02] ${
						active ? 'bg-white/20' : ''
					} ${className}`}
				>
					{children}
				</Link>
			)}
		</>
	);
}
