import { User } from 'app/api/user/types';
import useSWR from 'node_modules/swr/dist/index';

import fetcher from 'lib/fetcher';

export const USER_CACHE_KEY = '/api/user';

export function useUser() {
	const { data, error, mutate } = useSWR<User>(USER_CACHE_KEY, fetcher, {
		refreshInterval: 5 * 60 * 1000,
		revalidateOnFocus: false,
		keepPreviousData: true,
	});

	const isLoading = !data && !error;

	return {
		user: data,
		isLoading,
		error,
		mutate,
	};
}
