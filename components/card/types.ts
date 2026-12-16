export interface Income {
	id: string;
	name: string;
	price: string;
	expected_amount: string;
	category: string;
	date: string;
	notes: string;
	created_at: string;
	updated_at: string;
	category_id: string;
}
export interface Expenses {
	id: string;
	name: string;
	price: string;
	expected_amount: string;
	category: string;
	date: string;
	notes: string;
	created_at: string;
	updated_at: string;
	category_id: string;
}

export interface EnhancedSummaryProps {
	incomes: Income[];
	expenses: Expenses[];
}
