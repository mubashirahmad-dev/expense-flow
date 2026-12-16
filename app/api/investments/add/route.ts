import { NextRequest, NextResponse } from 'next/server';

import { User } from 'app/api/user/types';

import { checkAuth } from 'lib/auth';
import prisma from 'lib/prisma';

import messages, { responses } from 'constants/messages';

export async function POST(request: NextRequest) {
	const { notes, name, price, category_id, date, units } = await request.json();
	return await checkAuth(async (user: User) => {
		try {
			await prisma.investments.create({
				data: { notes, name, price, category_id, user_id: user.id, date, units },
			});
			return NextResponse.json({ message: responses.investment.added }, { status: 201 });
		} catch (error) {
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	}, false);
}
