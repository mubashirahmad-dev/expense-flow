'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';

import { SignoutIcon } from 'components/icons';

import SidebarLink from './link';

interface SettingsNavigationProps {
	avatarUrl?: string;
	setShow: (show: boolean) => void;
	signOut: () => void;
}

export default function SettingsNavigation({ avatarUrl, setShow, signOut }: SettingsNavigationProps) {
	const pathname = usePathname();
	const settingsLinks = [
		// { href: 'mailto:imubashirahmad@gmail.com', name: 'Support', Icon: SupportIcon },
		{
			href: '/app/settings',
			name: 'Settings',
			customElement: (
				<div className="rounded-full overflow-hidden flex items-center justify-center">
					{avatarUrl ? (
						<Image src={avatarUrl} alt="Profile" width={40} height={30} className="object-cover" />
					) : (
						<div className="w-6 h-6 bg-gray-300 rounded-full" />
					)}
				</div>
			),
		},
	];

	return (
		<div className="flex flex-col items-start">
			{settingsLinks.map((link) => (
				<SidebarLink onClick={() => setShow(false)} key={link.href} active={pathname === link.href} href={link.href}>
					{link.customElement}
					<span className="ml-2 sm:hidden">{link.name}</span>
				</SidebarLink>
			))}
			<button
				className="mt-0.5 flex h-[40px] w-full items-start justify-center rounded-lg p-2 text-base tracking-wide text-white transition-all duration-300 hover:bg-white/10 hover:transform hover:scale-[1.02]"
				onClick={signOut}
				title="Sign out"
			>
				<div className="flex items-center">
					<SignoutIcon className="text-white" />
					<span className="ml-2 sm:hidden">Sign Out</span>
				</div>
			</button>
		</div>
	);
}
