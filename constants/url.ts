import { GITHUB_URL, TWITTER_URL } from 'lib/urls';

import { views } from './table';

const isProduction = process.env.NODE_ENV === 'production';

const baseUrl = isProduction ? `https://${process.env.NEXT_PUBLIC_PRODUCTION_URL}` : process.env.NEXT_PUBLIC_BASE_URL;

const url = {
	homeWithoutApp: baseUrl,
	home: baseUrl,
	api: `${baseUrl}api`,
	serverApi: baseUrl,
	app: {
		signin: `${baseUrl}app/signin`,
		signup: `${baseUrl}app/signup`,
		overview: `${baseUrl}app`,
		forgotPassword: `${baseUrl}app/auth/forget-password/`,
	},
	twitter: TWITTER_URL,
	github: GITHUB_URL,
};

export const getApiUrl = (filterKey: any, apiPath: string, categories: string[] = [], isNotRange = false) => {
	if (isNotRange) {
		return `/api/${apiPath}`;
	}

	if (filterKey === views.all.key) {
		return `/api/${apiPath}?categories=${categories?.join(',')}`;
	}

	if (filterKey) {
		const { start, end } = filterKey;
		return `/api/${apiPath}?from=${start}&to=${end}&categories=${categories.join(',')}`;
	}

	return `/api/${apiPath}?categories=${categories.join(',')}`;
};

export default url;
