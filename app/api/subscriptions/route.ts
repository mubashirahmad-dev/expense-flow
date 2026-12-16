import { NextRequest, NextResponse } from 'next/server';

import { format } from 'date-fns';

import { checkAuth } from 'lib/auth';
import { calculatePaidDates, calculatePrevRenewalDate, calculateRenewalDate } from 'lib/date';
import prisma from 'lib/prisma';

import { dateFormat } from 'constants/date';
import messages, { responses } from 'constants/messages';

import { User } from '../user/types';

interface Subscription {
	notes: string;
	name: string;
	price: number;
	paid: boolean;
	id: string;
	url: string;
	date: Date;
	active: boolean;
	cancelled_at: Date | null;
	renewal_date: string;
	prev_renewal_date: string;
	paid_dates?: any[];
}

export async function GET(request: NextRequest) {
	const { searchParams } = request.nextUrl;
	const from = searchParams.get('from') || '';
	const to = searchParams.get('to') || '';

	return await checkAuth(async (user: User) => {
		try {
			const data = await prisma.subscriptions.findMany({
				where: {
					user_id: user.id,
					date: {
						gte: from,
						lte: to,
					},
				},
				orderBy: { date: 'desc' },
			});

			let updatedDate = data.map((datum: any) => {
				const renewal_date = calculateRenewalDate(datum.date, datum.paid);
				const prev_renewal_date = format(calculatePrevRenewalDate(renewal_date, datum.paid), dateFormat);
				const paid_dates = calculatePaidDates(datum, from, to);

				return {
					...datum,
					renewal_date: format(renewal_date, dateFormat),
					prev_renewal_date,
					paid_dates,
				};
			});

			return NextResponse.json(updatedDate, { status: 200 });
		} catch (error) {
			console.error('Error fetching subscriptions data:', error);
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

			await prisma.subscriptions.delete({
				where: { id: id, user_id: user.id },
			});

			return NextResponse.json({ message: responses.subscription.deleted }, { status: 200 });
		} catch (error) {
			console.log('error : ', error);
			console.error('Error deleting subscription:', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}

export async function PUT(request: NextRequest) {
	return await checkAuth(async (user: User) => {
		try {
			const { notes, name, price, paid, id, url, date, active, cancelled_at } = await request.json();

			if (!id) {
				return NextResponse.json({ message: responses.required.id }, { status: 400 });
			}

			const updatedSubscription = await prisma.subscriptions.update({
				where: { id: id, user_id: user.id },
				data: { notes, name, price, date, url, paid, active, cancelled_at },
			});

			return NextResponse.json({ message: responses.subscription.updated }, { status: 200 });
		} catch (error) {
			console.error('Error updating subscription:', error);
			return NextResponse.json({ error, message: messages.request.failed }, { status: 500 });
		}
	});
}
