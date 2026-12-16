import { NextRequest, NextResponse } from 'next/server';

import { User } from 'app/api/user/types';

import { checkAuth } from 'lib/auth';
import prisma from 'lib/prisma';

import messages, { responses } from 'constants/messages';

export async function POST(request: NextRequest) {
	const { notes, name, price, paid, date, url } = await request.json();
	return await checkAuth(async (user: User) => {
		try {
			await prisma.subscriptions.create({
				data: { notes, name, price, paid, url, user_id: user.id, date },
			});
			return NextResponse.json({ message: responses.subscription.added }, { status: 201 });
		} catch (error) {
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	}, false);
}
