'use client';

import { useState } from 'react';

import { UserIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Combobox } from 'components/combobox';
import { useUser } from 'components/context/auth-provider';
import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card';
import { Input } from 'components/ui/input';
import { Label } from 'components/ui/label';

import data from 'data/currency.json';

import { updateUser } from './apis';

const currencyData = Object.keys(data)
	.map((key: string) => {
		const { name, currency } = data[key as keyof typeof data];
		const [currencyCode] = currency;
		if (!currencyCode) return false;

		return {
			label: `${name}`,
			value: `${currencyCode}`.toLowerCase(),
		};
	})
	.filter(Boolean);

export default function Account() {
	const { user } = useUser();
	const { email, currency } = user || {};
	const [isLoading, setIsLoading] = useState(false);

	const handleSelect = async (value: any) => {
		try {
			setIsLoading(true);
			const [selectedCurrency, locale] = value.split('-');
			await updateUser({ currency: selectedCurrency, locale });
			toast.success('Currency has been updated.');
		} catch (error) {
			console.log('error : ', error);
			toast.error('Error occured, please try again.');
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Card className="shadow-md border-0 overflow-hidden transition-all duration-300 hover:shadow-lg">
			<CardHeader className="bg-gradient-to-r from-[#0078A8]/10 to-[#3CAF7C]/10 border-b">
				<div className="flex items-center">
					<div className="bg-[#0078A8]/10 p-2 rounded-full mr-4">
						<UserIcon className="h-6 w-6 text-[#0078A8]" />
					</div>
					<CardTitle className="text-xl font-bold">Account Information</CardTitle>
				</div>
			</CardHeader>
			<CardContent className="pt-6">
				<div className="grid gap-6 sm:grid-cols-2">
					<div>
						<Label className="mb-3 block font-medium text-gray-700" htmlFor="email">
							Email Address
						</Label>
						<Input id="email" disabled defaultValue={email} className="bg-gray-50 border-gray-200" />
					</div>
					<div>
						<Label className="mb-3 block font-medium text-gray-700" htmlFor="currency">
							Preferred Currency
						</Label>
						<Combobox data={currencyData} selected={currency} onChange={handleSelect} disabled={isLoading} />
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
