import { Banknote, BarChart2, Newspaper } from 'lucide-react';

interface ReportCard {
	id: string;
	title: string;
	description: string;
	route: string;
	icon: React.ReactNode;
	ready?: boolean;
}

export const reports: ReportCard[] = [
	{
		id: 'balanceSheet',
		title: 'Balance Sheet',
		description: 'View your balance sheet report summarizing assets, and liabilities.',
		route: '/app/reports/balance-sheet',
		icon: <BarChart2 className="h-10 w-10 text-[#0078A8]" />,
		ready: true,
	},
	{
		id: 'financialStatement',
		title: 'Financial Statement',
		description: 'View your financial statement summarizing income, expenses, assets, and liabilities.',
		route: '/app/reports/balance-sheet',
		icon: <Newspaper className="h-10 w-10 text-[#0078A8]" />,
		ready: false,
	},
	{
		id: 'cashflowReport',
		title: 'Cash Flow Report',
		description: 'View your cash flow report to find where your cash is going and where it should be.',
		route: '/app/reports/balance-sheet',
		icon: <Banknote className="h-10 w-10 text-[#0078A8]" />,
		ready: false,
	},
	// Future reports can be added here
];
