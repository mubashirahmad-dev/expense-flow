const messages = {
	success: 'Successfully added!',
	updated: 'Successfully updated!',
	deleted: 'Successfully deleted!',
	loading: 'Loading...',
	error: 'Error occurred, please try again.',
	serverError: 'Internal Server Error',
	paymentSuccess: 'Your payment is successful, page will reload in 6 seconds.',
	paymentCancelled: 'Payment is cancelled, please try again',
	premiumUpgrade: 'Upgrade for access to premium features.',
	request: {
		failed: 'Failed to get the data',
		invalid: 'Invalid request',
	},
	account: {
		doesntexist: 'No such account, Sign up instead.',
		exist: 'This account already exists, Sign in instead.',
		unauthorized: 'Unauthorized request',
	},
	export: 'Export will begin shortly.',
	payments: {
		success: 'Your payment is successful, page will reload in 6 seconds.',
		dismissed: 'Payment is cancelled, please try again',
	},
};

export const responses = {
	forbidden: {
		update: 'Forbidden: You cannot modify this',
		delete: 'Forbidden: You cannot delete this.',
	},
	required: {
		id: 'ID is required',
	},
	invalid: {
		price: 'Invalid price',
	},
	expense: {
		added: 'added',
		updated: 'Expense updated',
		deleted: 'Expense deleted',
	},
	income: {
		added: 'added',
		updated: 'Income updated',
		deleted: 'Income deleted',
	},
	investment: {
		added: 'added',
		updated: 'Investment updated',
		deleted: 'Investment deleted',
	},
	subscription: {
		added: 'added',
		updated: 'Subscription updated',
		deleted: 'Subscription deleted',
	},
	category: {
		added: 'added',
		exists: 'Category already exists',
		notFound: 'Category not found',
		updated: 'Category updated',
		deleted: 'Category deleted',
	},
};

export const emails = {
	email: 'imubashirahmad@gmail.com',
	feedback: {
		subject: '🎉 New Feedback Received',
		sent: 'Feedback received.',
		failed: 'Failed to send, please try again.',
	},
	account: {
		deleted: 'Your Expense-Flow account is Deleted!',
	},
	welcome: {
		subject: '✨ Welcome to Expense-Flow',
	},
	usageLimit: {
		premiumExpired: {
			subject: 'Your Premium Plan Expired!',
			message: 'Your premium plan limit is reached, renew again to continue.',
		},
		premium: {
			subject: 'Your Premium Plan usage exceeded!',
			message: 'Your premium plan limit is reached, renew to continue.',
		},
		basic: {
			subject: 'Your Basic Plan usage exceeded!',
			message: 'Your basic plan limit is reached, upgrade to premium plan.',
		},
	},
	sent: 'We just sent an email with magic link, check your inbox.',
	from: 'mrjanjua from Expense-Flow <imubashirahmad@gmail.com>',
	signin: { subject: 'Sign in link for Expense-Flow' },
	signup: { subject: 'Sign up link for Expense-Flow' },
};

export default messages;
