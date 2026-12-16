const defaultCurrency = 'PKR';
const defaultLocale = 'en-PK';
const defaultDateStyle = { day: '2-digit', month: 'short', year: 'numeric' };
const timeStyle = { hour: 'numeric', minute: 'numeric' };
const currencyStyle = {
	style: 'currency' as const,
	currency: '',
	minimumFractionDigits: 0,
	maximumFractionDigits: 2,
};

type Currency = {
	value: number | bigint;
	currency?: string;
	locale?: any;
	fixed?: number;
};

type Date = {
	date: string;
	locale?: string;
	dateStyle?: any;
};

export const formatCurrency = ({ value, currency = defaultCurrency, locale = defaultLocale, fixed }: Currency): any => {
	try {
		// return new Intl.NumberFormat(locale, { ...currencyStyle, currency }).format(value).replace(/^(\D+)/, '$1 ');
		return toFixed(value, fixed);
	} catch {
		return toFixed(value, fixed);
	}
};

export const formatDate = ({ date, locale = defaultLocale, dateStyle = defaultDateStyle }: Date): any => {
	try {
		return new Intl.DateTimeFormat(locale, dateStyle).format(new Date(date));
	} catch {
		return date;
	}
};

export const getCurrencySymbol = (
	currency: string = defaultCurrency,
	locale: string = defaultLocale
): String | undefined => {
	try {
		return new Intl.NumberFormat(locale, { ...currencyStyle, currency })
			?.formatToParts(1)
			?.find((x) => x.type === 'currency')?.value;
	} catch {
		return '';
	}
};

export const toNumber = (value: unknown): number => {
	const num = Number(value);
	return isNaN(num) ? 0 : num;
};

export const formatNumberWithCommas = (value: unknown): string => {
	const numericValue = toNumber(value);
	return numericValue.toLocaleString('en-US');
};

export const toFixed = (value: unknown, fixed?: number): number => {
	const num = Number(value);
	if (isNaN(num)) return 0;
	return parseFloat(num.toFixed(fixed ?? 2));
};
