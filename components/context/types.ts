export interface DataItem {
	id: string;
	name: string;
}

export interface Data {
	Data: Array<any>;
}

export interface DataContextValue {
	data: DataItem[];
	loading: boolean;
	filter: {
		// name: string;
		start: any;
		end: any;
		setFilter: (name: any) => void;
		onFilter: (categories: string[]) => void;
	};
	mutate: () => Promise<any>;
}

export type Props = {
	children: React.ReactNode;
	name: string;
	isRange?: boolean;
};
