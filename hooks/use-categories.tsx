import { useMemo } from 'react';

import useSWR from 'swr';

import { apiUrls } from 'lib/apiUrls';

export interface Category {
	id: string;
	name: string;
	emoji?: string;
	type: string;
	user_id: string | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
}

const fetcher = async (url: string) => {
	const res = await fetch(url);
	if (!res.ok) throw new Error('Failed to fetch categories');
	return res.json();
};

export const useCategories = (type: string) => {
	// Compute the API URL only once using useMemo.
	const apiUrl = useMemo(() => `${apiUrls.category.get}?type=${type}`, [type]);

	// Use SWR to fetch the data.
	const { data, mutate, isLoading } = useSWR<Category[]>(apiUrl, fetcher, {
		revalidateOnFocus: false,
		dedupingInterval: 60000,
		fallbackData: [],
	});

	return {
		categories: data,
		loading: isLoading,
		mutate,
	};
};
