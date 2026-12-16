import { NextRequest, NextResponse } from 'next/server';

import { User } from 'app/api/user/types';

import { checkAuth } from 'lib/auth';
import prisma from 'lib/prisma';

import messages, { responses } from 'constants/messages';

// POST /api/categories/add
export async function POST(request: NextRequest) {
	return await checkAuth(async (user: User) => {
		try {
			const { name, emoji, type } = await request.json();
			if (!name || !type) {
				return NextResponse.json({ message: 'Missing required fields: name and type' }, { status: 400 });
			}

			const existingCategory = await prisma.categories.findFirst({
				where: { name, type: type, user_id: user.id, deletedAt: null },
			});
			if (existingCategory) {
				return NextResponse.json({ message: responses.category.exists }, { status: 400 });
			}
			const newCategory = await prisma.categories.create({
				data: {
					name,
					emoji,
					type,
					user_id: user.id,
					deletedAt: null,
				},
			});
			return NextResponse.json({ message: responses.category.added }, { status: 201 });
		} catch (error) {
			console.error('Error creating category: ', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}
