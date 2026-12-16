'use client';

import { useState } from 'react';

import CircleLoader from 'components/loader/circle';
import { Button } from 'components/ui/button';

import Modal from '.';

interface DeleteModalProps {
	title: string;
	show: boolean;
	onHide: () => void;
	onDelete: () => void;
}

export default function DeleteModal({ title, show, onHide, onDelete }: DeleteModalProps) {
	const [loading, setLoading] = useState(false);

	const handleDelete = async () => {
		setLoading(true);
		await onDelete();
		setLoading(false);
	};

	const handleClose = async () => {
		onHide();
	};

	return (
		<Modal show={show} title={`Delete ${title}`} onHide={onHide} someRef={null}>
			<div className="text-sm text-primary dark:text-muted-foreground">
				This action cannot be reveresed, please provide confirmation if you want to delete this item.
			</div>
			<div className="flex justify-end items-center gap-1 mb-32 sm:mb-1">
				<Button onClick={handleClose} variant={'default'} disabled={loading} className="mt-4 hover:bg-gray-800">
					Cancel
				</Button>

				<Button
					onClick={handleDelete}
					variant={'destructive'}
					disabled={loading}
					className="user-select-none mt-4 bg-red-400 hover:bg-red-500"
				>
					{loading ? <CircleLoader /> : 'Confirm delete'}
				</Button>
			</div>
		</Modal>
	);
}
