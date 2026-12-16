import { MetadataRoute } from 'next';

import { BASE_URL, SITE_URL } from 'lib/urls';

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: BASE_URL,
			lastModified: new Date(),
		},
		{
			url: SITE_URL,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}signin`,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}siginup`,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}expenses`,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}income`,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}investments`,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}settings`,
			lastModified: new Date(),
		},
	];
}
