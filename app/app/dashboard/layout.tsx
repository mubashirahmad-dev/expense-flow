import dynamic from 'next/dynamic';
import { Inter } from 'next/font/google';
import { cookies } from 'next/headers';

import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
// import NextTopLoader from 'nextjs-toploader';
import { redirect } from 'node_modules/next/navigation';

import { AuthProvider } from 'components/context/auth-provider';
import { DatePickerProvider } from 'components/context/datepicker-provider';
import { SidebarContextProvider } from 'components/context/sidebar-provider';
// import { ThemeProvider } from 'components/context/theme-provider';
import DashboardLayout from 'components/layout';
import { Toaster } from 'components/ui/sonner';

import { Database } from 'lib/database.types';

const Sidebar = dynamic(() => import('components/sidebar'), {
	ssr: true,
	loading: () => <div>...</div>,
});

interface LayoutProps {
	children: React.ReactNode;
}

const inter = Inter({ subsets: ['latin'] });

const supabaseOption = {
	supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
	supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
};

const title = 'Expense-Flow – Overview';
const description = 'Effortlessly Track and Manage Expenses.';

export const metadata = {
	title,
	description,
};

export const revalidate = 86400;

export default async function Layout({ children }: LayoutProps) {
	const cookieStore = cookies();
	let cachedToken: string | undefined = undefined;
	for (const { name, value } of cookieStore.getAll()) {
		if (name.includes('auth-token')) {
			cachedToken = value;
			break;
		}
	}

	const supabase = createServerComponentClient<Database>({ cookies }, supabaseOption);

	let session = null;
	if (cachedToken) {
		console.log('Cached token hit.');
		const { data: userData } = await supabase.auth.getUser();
		if (!userData?.user) {
			redirect('/');
		}
		session = { access_token: cachedToken, user: userData.user };
	} else {
		console.log('Token verfication hit.');
		const { data } = await supabase.auth.getSession();
		session = data?.session;
		if (!session?.access_token) {
			if (typeof window !== 'undefined') {
				window.location.href = '/';
			}
			return null;
		}
	}

	console.log('session user : ', session.user);
	const initialUser = { email: session.user.email };

	return (
		<>
			{/* <NextTopLoader color="#0076ff" height={2} showSpinner={false} /> */}
			<AuthProvider accessToken={session.access_token} initialUser={initialUser}>
				{/* <ThemeProvider attribute="class" defaultTheme="system" enableSystem> */}
				<main className="relative flex min-h-full min-w-full bg-background">
					<DashboardLayout>
						<SidebarContextProvider>
							<Sidebar avatarUrl={session.user.user_metadata.avatar_url} />
							<DatePickerProvider>
								<div className="h-full w-full sm:ml-[64px]">
									<div className="flex h-full w-full flex-col max-sm:ml-0">{children}</div>
								</div>
							</DatePickerProvider>
						</SidebarContextProvider>
					</DashboardLayout>
				</main>
				{/* </ThemeProvider> */}
				<Toaster closeButton position="top-right" theme="system" visibleToasts={3} richColors />
			</AuthProvider>
		</>
	);
}
