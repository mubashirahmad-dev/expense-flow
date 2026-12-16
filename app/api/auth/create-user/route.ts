import { NextResponse } from 'next/server';

import { Database } from 'lib/database.types';
import prisma from 'lib/prisma';

export async function POST(request: Request) {
	try {
		const { user } = await request.json();
		if (!user || !user.id) {
			return NextResponse.json({ message: 'Invalid user data' }, { status: 400 });
		}

		const existingUser = await prisma.users.findUnique({ where: { id: user.id } });
		if (!existingUser) {
			await prisma.users.create({
				data: {
					id: user.id,
					email: user.email || '',
					currency: 'PKR',
				},
			});
		}

		return NextResponse.json({ message: 'User record ensured.' });
	} catch (error: any) {
		console.error('Error in create-user endpoint:', error);
		return NextResponse.json({ message: error.message }, { status: 500 });
	}
}
