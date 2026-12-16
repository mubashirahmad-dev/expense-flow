import { create } from 'zustand';

interface User {
	id: string;
	email: string;
	billing_start_date: string;
	plan_status: 'basic' | 'premium';
	usage: number;
	order_status: 'paid' | 'unpaid';
	basic_usage_limit_email: boolean;
	premium_usage_limit_email: boolean;
	premium_plan_expired_email: boolean;
}

interface UserStore {
	user: User | null;
	setUser: (user: User) => void;
	clearUser: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
	user: null,
	setUser: (user: User) => set({ user }),
	clearUser: () => set({ user: null }),
}));
