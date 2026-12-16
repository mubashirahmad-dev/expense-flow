'use client';

import { MoonIcon, SunIcon } from '@radix-ui/react-icons';
import { Paintbrush } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from 'components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from 'components/ui/dropdown-menu';

export default function Theme() {
	const { setTheme } = useTheme();

	return (
		<Card className="shadow-md border-0 overflow-hidden transition-all duration-300 hover:shadow-lg">
			<CardHeader className="bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b">
				<div className="flex items-center">
					<div className="bg-[#0078A8]/10 p-2 rounded-full mr-4">
						<Paintbrush className="h-6 w-6 text-[#0078A8]" />
					</div>
					<CardTitle className="text-xl font-bold">Appearance</CardTitle>
				</div>
			</CardHeader>
			<CardContent className="pt-6">
				<div className="flex items-center justify-between">
					<div className="space-y-2">
						<h3 className="font-medium text-gray-800">Theme Settings</h3>
						<p className="text-sm text-gray-600">Change how this app looks and feels in your browser.</p>
					</div>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								className="shrink-0 rounded-full bg-gradient-to-r from-[#0078A8] to-[#3CAF7C] hover:from-[#00689A] hover:to-[#309A6A] text-white"
								variant="outline"
								size="icon"
							>
								<SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
								<MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
								<span className="sr-only">Toggle theme</span>
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="border-0 shadow-lg">
							<DropdownMenuItem onClick={() => setTheme('light')}>Light</DropdownMenuItem>
							<DropdownMenuItem onClick={() => setTheme('dark')}>Dark</DropdownMenuItem>
							<DropdownMenuItem onClick={() => setTheme('system')}>System</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</CardContent>
		</Card>
	);
}
