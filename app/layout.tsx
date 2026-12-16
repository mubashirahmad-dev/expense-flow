import { Viewport } from 'next';
import { Inter } from 'next/font/google';

import { BASE_URL } from 'lib/urls';

import manifest from '../public/manifest.json';
import './globals.css';
import './overwrites.css';

const inter = Inter({ subsets: ['latin'] });

const title = 'Expense-Flow – Track your expenses with ease';
const description = 'Effortlessly Track and Manage Expenses.';

export const metadata = {
	title,
	description,
	manifest: manifest,
	twitter: {
		card: 'summary_large_image',
		title,
		description,
		creator: '@mrjanjua',
		// images: [`${BASE_URL}/og.jpg`],
	},
	openGraph: {
		title,
		description,
		url: BASE_URL,
		type: 'website',
		// images: [`${BASE_URL}/og.jpg`],
	},
	icons: {
		icon: `${BASE_URL}/icons/icon.svg`,
		shortcut: `${BASE_URL}/favicon.ico`,
		apple: `${BASE_URL}/icons/apple-icon.png`,
	},
	appleWebApp: {
		title,
		statusBarStyle: 'black',
		startupImage: [`${BASE_URL}/icons/apple-icon.png`],
	},
	metadataBase: new URL('http:localhost:3000'),
};

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	userScalable: false,
	themeColor: '#09090b',
};

export const revalidate = 0;

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body className={`${inter.className} flex h-full flex-col text-gray-600 antialiased`}>{children}</body>
		</html>
	);
}
