import { NextRequest, NextResponse } from 'next/server';

import { CategoryType, PrismaClient } from '@prisma/client';

import { checkAuth } from 'lib/auth';

import messages, { responses } from 'constants/messages';

import { User } from '../user/types';

const prisma = new PrismaClient();

// GET /api/categories?type=
export async function GET(req: NextRequest) {
	return await checkAuth(async (user: User) => {
		try {
			const { searchParams } = req.nextUrl;
			const typeParam = searchParams.get('type') || '';

			let typeFilter = {};
			if (typeParam) {
				const validTypes = Object.values(CategoryType);
				if (validTypes.includes(typeParam as CategoryType)) {
					typeFilter = { type: typeParam as CategoryType };
				}
			}

			const categories = await prisma.categories.findMany({
				where: {
					deletedAt: null,
					OR: [{ user_id: user.id }, { user: { email: 'webmaster@example.com' } }],
					...typeFilter,
				},
				orderBy: { name: 'asc' },
				select: { id: true, name: true, emoji: true, type: true },
			});
			return NextResponse.json(categories);
		} catch (error) {
			console.error('Error fetching category data: ', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}

// PUT /api/categories/
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
	return await checkAuth(async (user: User) => {
		try {
			const { id, name, emoji, type } = await request.json();
			const category = await prisma.categories.findUnique({
				where: { id: id },
			});
			if (!category || category.deletedAt !== null) {
				return NextResponse.json({ message: responses.category.notFound }, { status: 404 });
			}
			if (category.user_id !== user.id) {
				return NextResponse.json({ message: responses.forbidden.update }, { status: 403 });
			}
			const updatedCategory = await prisma.categories.update({
				where: { id: params.id },
				data: { name, emoji, type },
				select: { id: true, name: true, emoji: true, type: true },
			});
			return NextResponse.json({ message: responses.category.updated }, { status: 200 });
		} catch (error) {
			console.error('Error updating category:', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}

// DELETE /api/categories/[id]
// export async function DELETE({ params }: { params: { id: string } }) {
// 	return await checkAuth(async (user: User) => {
// 		try {
// 			const category = await prisma.categories.findUnique({
// 				where: { id: params.id },
// 			});
// 			if (!category || category.deletedAt !== null) {
// 				return NextResponse.json({ message: responses.category.notFound }, { status: 404 });
// 			}
// 			if (category.user_id !== user.id) {
// 				return NextResponse.json({ message: responses.forbidden.delete }, { status: 403 });
// 			}
// 			const deletedCategory = await prisma.categories.update({
// 				where: { id: params.id },
// 				data: { deletedAt: new Date() },
// 			});
// 			return NextResponse.json({ message: responses.category.deleted }, { status: 200 });
// 		} catch (error) {
// 			console.error('Error deleting category:', error);
// 			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
// 		}
// 	});
// }
