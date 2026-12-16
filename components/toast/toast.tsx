import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';
import { toast as sonnerToast } from 'sonner';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
	message: string;
	description?: string;
	items?: Array<{
		text: string;
		error?: boolean;
	}>;
	duration?: number;
}

interface ToastOptions {
	duration?: number;
	dismissible?: boolean;
}

const defaultDurations = {
	success: 3000,
	error: 5000,
	warning: 5000,
	info: 4000,
};

const getIcon = (type: ToastType) => {
	switch (type) {
		case 'success':
			return <CheckCircle className="h-5 w-5 text-green-500" />;
		case 'error':
			return <XCircle className="h-5 w-5 text-red-500" />;
		case 'warning':
			return <AlertCircle className="h-5 w-5 text-yellow-500" />;
		case 'info':
			return <Info className="h-5 w-5 text-blue-500" />;
	}
};

const ToastContent = ({ message, description, items }: Omit<ToastProps, 'duration'>) => {
	return (
		<div>
			<div className="mb-1">{message}</div>

			{description && <div className="text-sm text-gray-600 mb-1">{description}</div>}

			{items && items.length > 0 && (
				<div className="text-xs text-gray-600 mt-1">
					{items.map((item, idx) => (
						<div key={idx} className="truncate">
							• {item.text}
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export const toast = {
	success: (props: ToastProps, options?: ToastOptions) => {
		const { message, description, items, duration } = props;

		return sonnerToast(
			<div className="flex items-center gap-2">
				{getIcon('success')}
				<ToastContent message={message} description={description} items={items} />
			</div>,
			{
				duration: duration || options?.duration || defaultDurations.success,
				dismissible: options?.dismissible !== false,
			}
		);
	},

	error: (props: ToastProps, options?: ToastOptions) => {
		const { message, description, items, duration } = props;

		return sonnerToast(
			<div className="flex items-center gap-2">
				{getIcon('error')}
				<ToastContent message={message} description={description} items={items} />
			</div>,
			{
				duration: duration || options?.duration || defaultDurations.error,
				dismissible: options?.dismissible !== false,
			}
		);
	},

	warning: (props: ToastProps, options?: ToastOptions) => {
		const { message, description, items, duration } = props;

		return sonnerToast(
			<div className="flex items-center gap-2">
				{getIcon('warning')}
				<ToastContent message={message} description={description} items={items} />
			</div>,
			{
				duration: duration || options?.duration || defaultDurations.warning,
				dismissible: options?.dismissible !== false,
			}
		);
	},

	info: (props: ToastProps, options?: ToastOptions) => {
		const { message, description, items, duration } = props;

		return sonnerToast(
			<div className="flex items-center gap-2">
				{getIcon('info')}
				<ToastContent message={message} description={description} items={items} />
			</div>,
			{
				duration: duration || options?.duration || defaultDurations.info,
				dismissible: options?.dismissible !== false,
			}
		);
	},

	// Helper for API response handling
	apiResponse: (response: any, successMessage?: string) => {
		if (!response) {
			return toast.error({ message: 'An unknown error occurred' });
		}

		// Handle bulk operations with success/error counts
		if (
			response.success &&
			response.errors &&
			typeof response.success.count === 'number' &&
			typeof response.errors.count === 'number'
		) {
			const { success, errors } = response;

			if (success.count > 0 && errors.count === 0) {
				// All succeeded
				toast.success({
					message: successMessage || `Successfully processed ${success.count} item${success.count !== 1 ? 's' : ''}`,
				});
			} else if (success.count > 0 && errors.count > 0) {
				// Partial success
				toast.warning({
					message: `Processed ${success.count} item${success.count !== 1 ? 's' : ''}, but ${errors.count} failed`,
					items: errors.entries
						.slice(0, 3)
						.map((entry: any) => ({
							text: `Item ${entry.index + 1}: ${
								entry.error && typeof entry.error === 'string' && entry.error.includes('Invalid')
									? 'Database type error'
									: entry.error || 'Unknown error'
							}`,
							error: true,
						}))
						.concat(errors.entries.length > 3 ? [{ text: `And ${errors.entries.length - 3} more errors` }] : []),
				});
			} else {
				// All failed
				toast.error({
					message: 'Failed to process any items',
					items: errors.entries
						.slice(0, 3)
						.map((entry: any) => ({
							text: `Item ${entry.index + 1}: ${
								entry.error && typeof entry.error === 'string' && entry.error.includes('Invalid')
									? 'Database type error'
									: entry.error || 'Unknown error'
							}`,
							error: true,
						}))
						.concat(errors.entries.length > 3 ? [{ text: `And ${errors.entries.length - 3} more errors` }] : []),
				});
			}

			return;
		}

		// Simple success/error message
		if (response.success || (response.message && !response.error)) {
			toast.success({
				message: successMessage || response.message || 'Operation completed successfully',
			});
		} else {
			toast.error({
				message: response.message || 'An error occurred',
				description: response.error,
			});
		}
	},
};
