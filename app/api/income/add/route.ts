import { NextRequest, NextResponse } from 'next/server';

import { User } from 'app/api/user/types';

import { checkAuth } from 'lib/auth';
import prisma from 'lib/prisma';

import messages, { responses } from 'constants/messages';

export async function POST(request: NextRequest) {
	const { notes, name, price, expected_amount, category_id, date } = await request.json();
	return await checkAuth(async (user: User) => {
		try {
			await prisma.income.create({
				data: { notes, name, price, expected_amount, category_id, user_id: user.id, date },
			});

			return NextResponse.json({ message: responses.income.added }, { status: 201 });
		} catch (error) {
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	}, false);
}
