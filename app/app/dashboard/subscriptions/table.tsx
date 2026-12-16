'use client';

import { useCallback, useState } from 'react';

import { toast } from 'sonner';

import Add from 'components/add-button';
import { useUser } from 'components/context/auth-provider';
import { useData } from 'components/context/data-provider';
import DeleteModal from 'components/modal/delete-modal';
import DataTable from 'components/table/data-table';

import { sortByKey } from 'lib/extractor';
import { lookup } from 'lib/lookup';

import messages, { responses } from 'constants/messages';

import { deleteSubscription, editSubscription } from './apis';
import { columns } from './columns';
import { Subscriptions } from './types';

export default function SubscriptionsTable() {
	const [selected, setSelected] = useState({});
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [deleteId, setDeleteId] = useState<string | null>(null);

	const { data, loading, mutate: mutateData } = useData();
	const { user, mutate: userMutate } = useUser();

	const mutate = useCallback(async () => {
		mutateData.mutateSubscriptions();
		userMutate();
	}, [userMutate, mutateData]);

	const openDeleteModal = useCallback((id: string) => {
		setDeleteId(id);
		setShowDeleteModal(true);
	}, []);

	const handleDelete = useCallback(async () => {
		if (deleteId) {
			try {
				const response = await deleteSubscription(deleteId);
				if (response.message === responses.subscription.deleted) {
					toast.success(messages.deleted);
					mutate();
				} else {
					console.error('response :', response);
					toast.error(messages.error);
				}
			} catch {
				toast.error(messages.error);
			}
		}
		setShowDeleteModal(false);
		setDeleteId(null);
	}, [deleteId, mutate]);

	const onChange = useCallback(
		async (data: Subscriptions | any) => {
			try {
				await editSubscription(data);
				toast.success(messages.updated);
				mutate();
			} catch {
				toast.error(messages.error);
			}
		},
		[mutate]
	);

	const onEdit = useCallback((data: Subscriptions | any) => {
		setSelected(data);
	}, []);

	const onHide = useCallback(() => {
		setSelected({});
	}, []);

	const onLookup = useCallback((name: string) => lookup({ data: data.subscriptions, name }), [data.subscriptions]);

	return (
		<div className="ml-1 mr-1 mt-1 sm:ml-4 sm:mr-4 sm:mt-4">
			<DataTable
				options={{ user, onDelete: openDeleteModal, onEdit, onChange }}
				filter={{
					name: '',
					setFilter: () => null,
					onFilter: () => null,
				}}
				columns={columns}
				data={sortByKey(sortByKey(data.subscriptions, 'renewal_date'), 'active')}
				loading={loading}
				filename="Subscriptions"
				hideViewOptions
			/>

			<Add
				onHide={onHide}
				onLookup={onLookup}
				selected={selected}
				mutate={mutate}
				type="subscription"
				fixedPosition={true}
			/>

			<DeleteModal
				title="Subscription"
				show={showDeleteModal}
				onHide={() => setShowDeleteModal(false)}
				onDelete={handleDelete}
			/>
		</div>
	);
}
