// prisma/seeders/categoriesData.ts

const categoriesData = (() => {
	// Expenses categories (object values with { name, emoji })
	const expensesCategorySeed = {
		'': { name: 'Select', emoji: ' ' },
		education: { name: 'Education', emoji: '📚' },
		entertainment: { name: 'Entertainment', emoji: '🍿' },
		bills: { name: 'Bills', emoji: '🧾' },
		food: { name: 'Food', emoji: '🍔' },
		grocery: { name: 'Grocery', emoji: '🛒' },
		order: { name: 'Online Order', emoji: '📦' },
		other: { name: 'Others', emoji: '🤷🏻‍♂️' },
		emi: { name: 'EMI', emoji: '🤑' },
		sports: { name: 'Sports', emoji: '⚽️' },
		savings: { name: 'Savings', emoji: '💰' },
		debt: { name: 'Debt', emoji: '💸' },
		loan: { name: 'Loan', emoji: '🤫' },
		medical: { name: 'Medical', emoji: '🏥' },
		rent: { name: 'Rent', emoji: '🏠' },
		shopping: { name: 'Shopping', emoji: '🛍️' },
		travel: { name: 'Travel', emoji: '✈️' },
	};

	// Income categories (plain string values)
	const incomeCategorySeed = {
		'': 'Select',
		ads: 'Ads',
		other: 'Other',
		passiveincome: 'Passive Income',
		salary: 'Salary',
		youtube: 'Youtube',
	};

	// Investment categories (plain string values)
	const investmentCategorySeed = {
		'': 'Select',
		crypto: 'Crypto Currency',
		indianstock: 'Indian Stock',
		mutualfunds: 'Mutual Funds',
		other: 'Other',
		usstock: 'US Stock',
	};

	// Subscription categories (object values with { name, key })
	const subscriptionCategorySeed = {
		monthly: { name: 'Monthly', key: 'monthly' },
		yearly: { name: 'Yearly', key: 'yearly' },
	};

	return {
		expensesCategorySeed,
		incomeCategorySeed,
		investmentCategorySeed,
		subscriptionCategorySeed,
	};
})();

module.exports = categoriesData;
