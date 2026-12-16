import { apiUrls } from 'lib/apiUrls';

import { Subscriptions } from './types';

export const addSubscription = async (data: Subscriptions) => {
	const res = await fetch(apiUrls.subscriptions.add, { method: 'POST', body: JSON.stringify(data) });
	if (!res.ok) {
		const error = await res.json();
		throw error;
	}
	return await res.json();
};

export const deleteSubscription = async (id: string) => {
	const res = await fetch(apiUrls.subscriptions.modify, { method: 'DELETE', body: JSON.stringify({ id: id }) });
	return await res.json();
};

export const editSubscription = async (data: Subscriptions) => {
	const res = await fetch(apiUrls.subscriptions.modify, { method: 'PUT', body: JSON.stringify(data) });
	return await res.json();
};
