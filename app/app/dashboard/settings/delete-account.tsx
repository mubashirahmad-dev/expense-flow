'use client';

import { useState } from 'react';

import { AlertTriangle } from 'lucide-react';

import DeleteModal from 'components/modal/user-delete';
import { Button } from 'components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'components/ui/card';

export default function DeleteAccount() {
	const [show, setShow] = useState(false);
	const onHide = () => setShow(false);

	return (
		<>
			<Card className="shadow-md border border-red-200 overflow-hidden transition-all duration-300 hover:shadow-lg">
				<CardHeader className="bg-red-50 border-b border-red-200">
					<div className="flex items-center">
						<div className="bg-red-100 p-2 rounded-full mr-4">
							<AlertTriangle className="h-6 w-6 text-red-500" />
						</div>
						<CardTitle className="text-xl font-bold text-red-700">Delete Account</CardTitle>
					</div>
				</CardHeader>
				<CardContent className="pt-6">
					<div className="flex items-start">
						<div className="flex-grow">
							<p className="text-gray-700">
								Permanently delete your account and all its associated data. This action cannot be undone and will:
							</p>
							<ul className="mt-3 space-y-2 text-sm text-gray-600">
								<li className="flex items-center">
									<span className="mr-2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
									Remove all your expense records and reports
								</li>
								<li className="flex items-center">
									<span className="mr-2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
									Delete your user profile and preferences
								</li>
								<li className="flex items-center">
									<span className="mr-2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
									Cancel any active subscriptions
								</li>
							</ul>
						</div>
					</div>
				</CardContent>
				<CardFooter className="flex justify-end bg-red-50 border-t border-red-200 py-4">
					<Button
						size="sm"
						variant="destructive"
						className="bg-red-600 hover:bg-red-700 text-white"
						onClick={() => setShow(true)}
					>
						Delete Account
					</Button>
				</CardFooter>
			</Card>
			<DeleteModal show={show} onHide={onHide} />
		</>
	);
}
