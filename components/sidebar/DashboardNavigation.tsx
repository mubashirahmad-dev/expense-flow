'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
	ExpensesIcon,
	IncomeIcon,
	InvestmentIcon,
	OverviewIcon,
	ReportIcon,
	SubscriptionsIcon,
} from 'components/icons';
import { Separator } from 'components/ui/separator';

import shortcuts from 'constants/shortcuts';

import SidebarLink from './link';

const dashboardLinks = [
	{ name: 'Overview', href: '/app', Icon: OverviewIcon, shortcutText: shortcuts.menu.overview.shortcut },
	{ name: 'Income', href: '/app/income', Icon: IncomeIcon, shortcutText: shortcuts.menu.income.shortcut },
	{ name: 'Expenses', href: '/app/expenses', Icon: ExpensesIcon, shortcutText: shortcuts.menu.expenses.shortcut },
	{
		name: 'Investments',
		href: '/app/investments',
		Icon: InvestmentIcon,
		shortcutText: shortcuts.menu.investments.shortcut,
	},
	{
		name: 'Subscriptions',
		href: '/app/subscriptions',
		Icon: SubscriptionsIcon,
		shortcutText: shortcuts.menu.subscriptions.shortcut,
	},
	{
		name: 'Reports',
		href: '/app/reports',
		Icon: ReportIcon,
		shortcutText: shortcuts.menu.reports.shortcut,
	},
];

interface DashboardNavigationProps {
	setShow: (show: boolean) => void;
}

export default function DashboardNavigation({ setShow }: DashboardNavigationProps) {
	const pathname = usePathname();
	return (
		<div className="flex flex-col items-start">
			<Link
				onClick={() => setShow(false)}
				href="/app"
				className="flex flex-row mt-[3px] active:scale-95 rounded-lg p-1 transition-all focus:outline-none"
			>
				<Image className="block" src="/icons/icon.svg" width={37} height={30} alt="Expense-Flow" />
				<span className="ml-2 text-white font-bold sm:hidden">Expense Flow</span>
			</Link>
			<Separator className="mb-2 mt-[8px] border-t border-white opacity-30" />
			{dashboardLinks.map((link, index) => (
				<SidebarLink
					className={`gap-2 ${index === 0 ? '!mt-0' : ''}`}
					onClick={() => setShow(false)}
					key={link.name}
					name={link.name}
					active={pathname === link.href}
					href={link.href}
					shortcut={link.shortcutText}
				>
					<link.Icon className="text-white" />
					<span className="sm:hidden">{link.name}</span>
				</SidebarLink>
			))}
		</div>
	);
}
