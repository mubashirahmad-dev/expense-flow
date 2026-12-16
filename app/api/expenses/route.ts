import { NextRequest, NextResponse } from 'next/server';

import { checkAuth } from 'lib/auth';
import prisma from 'lib/prisma';

import messages, { responses } from 'constants/messages';

import { AuthenticatedRequest } from '../types';
import { User } from '../user/types';

export async function GET(request: AuthenticatedRequest) {
	const { searchParams } = request.nextUrl;
	const from = searchParams.get('from') || '';
	const to = searchParams.get('to') || '';
	const categories = searchParams.get('categories') || '';
	const categoryList = categories ? categories.split(',') : [];

	return await checkAuth(async (user: User) => {
		try {
			const where: any = {
				user_id: user.id,
			};

			if (to && from) {
				where.date = { lte: to, gte: from };
			}

			if (categoryList.length > 0) {
				where.category_id = { in: categoryList };
			}

			const data = await prisma.expenses.findMany({
				where,
				orderBy: { date: 'desc' },
				select: {
					notes: true,
					name: true,
					price: true,
					expected_amount: true,
					category: {
						select: { name: true, id: true },
					},
					paid_via: true,
					id: true,
					date: true,
					created_at: true,
					updated_at: true,
				},
			});

			const flattenedData = data.map((income: any) => ({
				...income,
				category: income.category?.name ?? null,
				category_id: income.category?.id ?? null,
			}));

			return NextResponse.json(flattenedData);
		} catch (error) {
			console.error('Error fetching expenses:', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}

export async function DELETE(request: NextRequest) {
	return await checkAuth(async (user: User) => {
		try {
			const { id } = await request.json();

			if (!id) {
				return NextResponse.json({ message: responses.required.id }, { status: 400 });
			}

			await prisma.expenses.delete({
				where: { id: id, user_id: user.id },
			});

			return NextResponse.json({ message: responses.expense.deleted }, { status: 200 });
		} catch (error) {
			console.error('Error deleting expense:', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}

export async function PUT(request: NextRequest) {
	return await checkAuth(async (user: User) => {
		try {
			const { notes, name, price, expected_amount, category_id, id, date, paid_via } = await request.json();

			if (!id) {
				return NextResponse.json({ message: responses.required.id }, { status: 400 });
			}

			const updatedExpense = await prisma.expenses.update({
				where: { id: id, user_id: user.id },
				data: { notes, name, price, expected_amount, category_id, paid_via, date },
				select: {
					notes: true,
					name: true,
					price: true,
					expected_amount: true,
					category: true,
					paid_via: true,
					id: true,
					date: true,
					created_at: true,
					updated_at: true,
				},
			});

			return NextResponse.json({ message: responses.expense.updated }, { status: 200 });
		} catch (error) {
			console.error('Error updating expense:', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}
