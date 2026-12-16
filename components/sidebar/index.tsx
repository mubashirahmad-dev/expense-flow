'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

import { Suspense, useCallback, useMemo, useState } from 'react';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useHotkeys } from 'react-hotkeys-hook';

import { useSidebar } from 'components/context/sidebar-provider';

import { cn } from 'lib/utils';

import shortcuts from 'constants/shortcuts';

const DashboardNavigation = dynamic(() => import('./DashboardNavigation'), {
	ssr: true,
	loading: () => <></>,
});
const SettingsNavigation = dynamic(() => import('./SettingsNavigation'), {
	ssr: true,
	loading: () => <></>,
});

const options = { keyup: true };

interface SidebarProps {
	avatarUrl?: string;
}

export default function Sidebar({ avatarUrl }: SidebarProps) {
	const router = useRouter();
	const supabase = createClientComponentClient();
	const { show, setShow } = useSidebar();

	// State for showing logout confirmation popup
	const [showLogoutPopup, setShowLogoutPopup] = useState(false);

	const menuShortcutList = useMemo(() => Object.values(shortcuts.menu).map((_) => _.shortcut), []);

	useHotkeys(
		menuShortcutList,
		useCallback(
			(_, handler) => {
				const keys = handler.keys?.join('');
				if (keys === shortcuts.menu.overview.shortcut) router.push('/app');
				if (keys === shortcuts.menu.income.shortcut) router.push('/app/income');
				if (keys === shortcuts.menu.expenses.shortcut) router.push('/app/expenses');
				if (keys === shortcuts.menu.investments.shortcut) router.push('/app/investments');
				if (keys === shortcuts.menu.subscriptions.shortcut) router.push('/app/subscriptions');
				// if (keys === shortcuts.menu.reports.shortcut) router.push('/app/reports');
			},
			[router]
		),
		options
	);

	// Sign out logic with confirmation popup
	const signOut = useCallback(async () => {
		try {
			// Proceed with sign out
			await supabase.auth.signOut();
			router.push('/app/signin');
		} catch (error) {
			console.error('Error signing out:', error);
		}
	}, [supabase, router]);

	// Show logout confirmation pop-up
	const handleLogoutClick = () => {
		setShowLogoutPopup(true);
	};

	// Confirm logout
	const handleConfirmLogout = () => {
		setShowLogoutPopup(false);
		signOut();
	};

	// Cancel logout
	const handleCancelLogout = () => {
		setShowLogoutPopup(false);
	};

	return (
		<>
			<div
				onClick={() => setShow(false)}
				className={`fixed inset-0 left-0 right-0 z-[1] hidden bg-black bg-opacity-10 backdrop-blur ${cn({
					'!block': show,
				})}`}
			/>
			<nav
				className={`fixed bottom-0 left-0 top-0 z-[1] hidden min-h-full w-auto flex-col bg-gradient-to-b from-[#0078A8] to-[#3CAF7C] px-3 py-2 transition-all sm:flex sm:w-auto sm:dark:border-r sm:dark:border-border ${cn(
					{
						'!block': show,
					}
				)}`}
			>
				<div className="z-[10] mb-[10px] flex h-full w-[100%] flex-col justify-between">
					<div className="flex h-full flex-col items-start justify-between">
						<Suspense fallback={<></>}>
							<DashboardNavigation setShow={setShow} />
						</Suspense>
						<Suspense fallback={<></>}>
							{/* Pass the `handleLogoutClick` directly */}
							<SettingsNavigation avatarUrl={avatarUrl} setShow={setShow} signOut={handleLogoutClick} />
						</Suspense>
					</div>
				</div>
			</nav>

			{/* Logout Confirmation Pop-up */}
			{showLogoutPopup && (
				<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[2]">
					<div className="bg-white p-6 rounded-lg max-w-sm w-full">
						<h3 className="text-lg font-semibold mb-4">Confirm Logout</h3>
						<p>Are you sure you want to log out?</p>
						<div className="flex justify-end mt-4">
							<button
								onClick={handleCancelLogout}
								className="px-4 py-2 mr-2 bg-gray-300 text-black rounded-md hover:bg-gray-400"
							>
								Cancel
							</button>
							<button
								onClick={handleConfirmLogout}
								className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
							>
								Confirm Logout
							</button>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
