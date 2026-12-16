import { NextRequest, NextResponse } from 'next/server';

import { User } from 'app/api/user/types';

import { checkAuth } from 'lib/auth';
import { toFixed } from 'lib/formatter';
import prisma from 'lib/prisma';

// Helper to convert string price values to numbers
const toNumber = (value: unknown): number => {
	const num = Number(value);
	return isNaN(num) ? 0 : num;
};

export async function GET(request: NextRequest) {
	const { searchParams } = new URL(request.url);
	const from = searchParams.get('from') || '';
	const to = searchParams.get('to') || '';

	return await checkAuth(async (user: User) => {
		try {
			// Build date filter if both from and to are provided
			const dateFilter = from && to ? { date: { gte: from, lte: to } } : {};

			// Fetch detailed records concurrently
			const [incomeRecords, expenseRecords, investmentRecords] = await Promise.all([
				prisma.income.findMany({
					where: { user_id: user.id, ...dateFilter },
					select: {
						id: true,
						name: true,
						price: true,
						created_at: true,
						updated_at: true,
					},
				}),
				prisma.expenses.findMany({
					where: { user_id: user.id, ...dateFilter },
					select: {
						id: true,
						name: true,
						price: true,
						paid_via: true,
						created_at: true,
						updated_at: true,
					},
				}),
				prisma.investments.findMany({
					where: { user_id: user.id, ...dateFilter },
					select: {
						id: true,
						name: true,
						price: true,
						units: true,
						created_at: true,
						updated_at: true,
					},
				}),
			]);

			// Map investments records to fix units to four decimals
			const formattedInvestments = investmentRecords.map((record: any) => ({
				...record,
				units: typeof record.units === 'number' ? record.units.toFixed(4) : toFixed(record.units, 4),
			}));

			// Aggregate the numeric values manually
			const totalIncome = incomeRecords.reduce((sum: any, rec: any) => sum + toNumber(rec.price), 0);
			const totalExpenses = expenseRecords.reduce((sum: any, rec: any) => sum + toNumber(rec.price), 0);
			const totalInvestments = investmentRecords.reduce((sum: any, rec: any) => sum + toNumber(rec.price), 0);

			// Compute summary values for the balance sheet
			const netResult = totalIncome + totalInvestments - totalExpenses;
			const assets = totalInvestments; // As defined: assets = investments
			const liabilities = totalExpenses; // Liabilities = expenses

			// Compose the response with both summary and detailed listings
			const result = {
				summary: {
					income: totalIncome,
					expenses: totalExpenses,
					investments: totalInvestments,
					netResult, // (Income + Investments) - Expenses
					assets,
					liabilities,
				},
				details: {
					income: incomeRecords,
					expenses: expenseRecords,
					investments: formattedInvestments,
				},
			};

			return NextResponse.json(result);
		} catch (error) {
			console.error('Error fetching detailed balance sheet:', error);
			return NextResponse.json({ error, message: 'Failed to fetch detailed balance sheet data.' }, { status: 500 });
		}
	});
}
