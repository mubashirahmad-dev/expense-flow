import { apiUrls } from 'lib/apiUrls';

export type CategoryData = {
	name: string;
	emoji: string;
	type: string; // e.g. "EXPENSE", "INCOME", etc.
};

export const getCategories = async () => {
	const res = await fetch(apiUrls.category.get, { method: 'GET', headers: { 'Content-Type': 'application/json' } });
	if (!res.ok) {
		const error = await res.json();
		throw error;
	}
	return await res.json();
};

// Add a new category
export const addCategory = async (data: CategoryData) => {
	const res = await fetch(apiUrls.category.add, {
		method: 'POST',
		body: JSON.stringify(data),
		headers: { 'Content-Type': 'application/json' },
	});
	if (!res.ok) {
		const error = await res.json();
		throw error;
	}
	return await res.json();
};

// Edit an existing category; note: data includes the category id.
export const editCategory = async (data: CategoryData & { id: string }) => {
	const res = await fetch(apiUrls.category.modify, {
		method: 'PUT',
		body: JSON.stringify(data),
		headers: { 'Content-Type': 'application/json' },
	});
	if (!res.ok) {
		const error = await res.json();
		throw error;
	}
	return await res.json();
};

// Optionally, a delete function (soft-delete) can be added:
export const deleteCategory = async (id: string) => {
	const res = await fetch(apiUrls.category.modify, {
		method: 'DELETE',
		body: JSON.stringify({ id }),
		headers: { 'Content-Type': 'application/json' },
	});
	if (!res.ok) {
		const error = await res.json();
		throw error;
	}
	return await res.json();
};
