import { NextRequest, NextResponse } from 'next/server';

import { checkAuth } from 'lib/auth';
import prisma from 'lib/prisma';
import redis from 'lib/redis';

import messages, { responses } from 'constants/messages';

import { User } from '../user/types';

interface Investment {
	id: string;
	name: string;
	price: string;
	units: string;
	category: string;
	notes: string | null;
	date: string;
	created_at: Date;
	updated_at: Date;
}

export async function GET(request: NextRequest) {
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

			const data: Investment[] = await prisma.investments.findMany({
				where,
				orderBy: { date: 'desc' },
				select: {
					notes: true,
					name: true,
					price: true,
					units: true,
					category: {
						select: { name: true, id: true },
					},
					id: true,
					date: true,
					created_at: true,
					updated_at: true,
				},
			});

			const flattenedData = data.map((investment: any) => ({
				...investment,
				category: investment.category?.name ?? null,
				category_id: investment.category?.id ?? null,
			}));

			return NextResponse.json(flattenedData);
		} catch (error) {
			console.error('Error fetching investments data:', error);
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

			await prisma.investments.delete({
				where: { id: id, user_id: user.id },
			});

			return NextResponse.json({ message: responses.investment.deleted }, { status: 200 });
		} catch (error) {
			console.error('Error deleting investment:', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}

export async function PUT(request: NextRequest) {
	return await checkAuth(async (user: User) => {
		try {
			const { notes, name, price, category_id, id, date, units } = await request.json();

			if (!id) {
				return NextResponse.json({ message: responses.required.id }, { status: 400 });
			}

			if (price <= 0) {
				return NextResponse.json({ message: responses.invalid.price }, { status: 400 });
			}

			const updatedInvestment = await prisma.investments.update({
				where: { id: id, user_id: user.id },
				data: { notes, name, price, category_id, date, units },
				select: {
					notes: true,
					name: true,
					price: true,
					units: true,
					category: true,
					id: true,
					date: true,
					created_at: true,
					updated_at: true,
				},
			});

			return NextResponse.json({ message: responses.investment.updated }, { status: 200 });
		} catch (error) {
			console.error('Error updating investment:', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}
