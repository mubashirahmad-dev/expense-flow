import { NextRequest, NextResponse } from 'next/server';

import { User } from 'app/api/user/types';

import { checkAuth } from 'lib/auth';
import prisma from 'lib/prisma';

import messages, { responses } from 'constants/messages';

export async function POST(request: NextRequest) {
	const { notes, name, price, expected_amount, category_id, date, paid_via } = await request.json();

	return await checkAuth(async (user: User) => {
		try {
			const response = await prisma.expenses.create({
				data: { notes, name, price, expected_amount, category_id, user_id: user.id, date, paid_via },
			});
			console.log('response at add expense : ', response);
			return NextResponse.json({ message: responses.expense.added }, { status: 201 });
		} catch (error) {
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	}, false);
}

export async function PUT(request: NextRequest) {
	const { expenses } = await request.json();

	if (!Array.isArray(expenses) || expenses.length === 0) {
		return NextResponse.json({ message: 'Invalid expenses data. Expected non-empty array.' }, { status: 400 });
	}

	return await checkAuth(async (user: User) => {
		const successfulEntries = [];
		const failedEntries = [];

		for (let i = 0; i < expenses.length; i++) {
			const expense = expenses[i];

			try {
				if (!expense.name || expense.price === undefined || !expense.category_id) {
					failedEntries.push({
						index: i,
						expense,
						error: 'Missing required fields (name, price, or category_id)',
					});
					continue;
				}

				const createdExpense = await prisma.expenses.create({
					data: {
						notes: expense.notes,
						name: expense.name,
						price: expense.price,
						expected_amount: expense.expected_amount,
						category_id: expense.category_id,
						date: expense.date,
						paid_via: expense.paid_via,
						user_id: user.id,
					},
				});

				successfulEntries.push({
					index: i,
					id: createdExpense.id,
				});
			} catch (error: any) {
				failedEntries.push({
					index: i,
					expense,
					error: error.message || 'Unknown error',
				});
			}
		}

		const allSucceeded = failedEntries.length === 0;
		const allFailed = successfulEntries.length === 0;

		let status = 201;
		if (allFailed) {
			status = 500;
		} else if (!allSucceeded) {
			status = 207;
		}

		return NextResponse.json(
			{
				message: allSucceeded
					? 'All expenses created successfully'
					: allFailed
						? 'All expenses failed to create'
						: 'Some expenses were created successfully',
				success: {
					count: successfulEntries.length,
					entries: successfulEntries,
				},
				errors: {
					count: failedEntries.length,
					entries: failedEntries,
				},
			},
			{ status }
		);
	}, false);
}
