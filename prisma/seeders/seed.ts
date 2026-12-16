// prisma/seeders/seed.ts
const { PrismaClient, Prisma } = require('@prisma/client');
const { v4: uuidv4 } = require('uuid');
// Import the categories data from our local seeder file.
const {
	expensesCategorySeed,
	incomeCategorySeed,
	investmentCategorySeed,
	subscriptionCategorySeed,
} = require('./categories-data');

const prisma = new PrismaClient();

// We'll store the seeding user's id here after creation.
let seedingUserId: any;

// Helper for expensesCategory (object values with { name, emoji })
const createCategoryArray = (categoryObj: any, type: any) => {
	return Object.entries(categoryObj)
		.filter(([key, value]: any) => key !== '' && value.name.toLowerCase() !== 'select')
		.map(([_, value]: any) => ({
			name: value.name,
			emoji: value.emoji,
			type: type,
			user_id: seedingUserId,
		}));
};

// Helper for income and investment categories (plain string values)
const createSimpleCategoryArray = (categoryObj: any, type: any) => {
	return Object.entries(categoryObj)
		.filter(([key, value]: any) => key !== '' && value.toLowerCase() !== 'select')
		.map(([_, value]) => ({
			name: value,
			emoji: '',
			type: type,
			user_id: seedingUserId,
		}));
};

// Helper for subscriptionCategory (object values with { name, key })
const createSubscriptionArray = (subscriptionObj: any) => {
	return Object.entries(subscriptionObj).map(([_, value]: any) => ({
		name: value.name,
		emoji: '',
		type: 'SUBSCRIPTION',
		user_id: seedingUserId,
	}));
};

async function main() {
	// Upsert the seeding user "webmaster@example.com"
	const seedingUser = await prisma.users.upsert({
		where: { email: 'webmaster@example.com' },
		update: {},
		create: {
			id: uuidv4(),
			email: 'webmaster@example.com',
			currency: 'PK',
			locale: 'en',
			plan_status: 'basic',
			trial_start_date: new Date(),
			usage: 0,
			basic_usage_limit_email: false,
			new_signup_email: false,
			premium_plan_expired_email: false,
			premium_usage_limit_email: false,
			monthly_email_report: false,
		},
	});

	seedingUserId = seedingUser.id;

	// Build arrays from the imported categories data
	const expenseCategories = createCategoryArray(expensesCategorySeed, 'EXPENSE');
	const incomeCategories = createSimpleCategoryArray(incomeCategorySeed, 'INCOME');
	const investmentCategories = createSimpleCategoryArray(investmentCategorySeed, 'INVESTMENT');
	const subscriptionCategories = createSubscriptionArray(subscriptionCategorySeed);

	// Combine all category arrays into one
	const allCategories = [...expenseCategories, ...incomeCategories, ...investmentCategories, ...subscriptionCategories];

	// Upsert each category using the composite unique key (name, type, user_id)
	for (const category of allCategories) {
		await prisma.categories.upsert({
			where: {
				unique_category_per_user: {
					name: category.name,
					type: category.type,
					user_id: category.user_id,
				},
			},
			update: {},
			create: {
				name: category.name,
				emoji: category.emoji,
				type: category.type,
				user_id: category.user_id,
				deletedAt: null,
			},
		});
	}
}

main()
	.then(async () => {
		console.log('Seeding finished.');
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error(e);
		await prisma.$disconnect();
		process.exit(1);
	});
