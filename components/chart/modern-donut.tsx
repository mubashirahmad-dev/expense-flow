import { formatCurrency } from 'lib/formatter';

export interface ExpenseData {
	name: string;
	value: number;
}

interface ModernDonutChartProps {
	data: ExpenseData[];
	size?: number;
	strokeWidth?: number;
	colors?: string[];
	currency: string;
	locale: string;
}

export default function ModernDonutChart({
	data,
	size = 240,
	strokeWidth = 20,
	colors = ['#3CAF7C', '#0078A8', '#00689A', '#309A6A', '#3CAF7C', '#2F855A'],
	currency,
	locale,
}: ModernDonutChartProps) {
	const totalExpense = data.reduce((acc, item) => acc + item.value, 0);
	const radius = size / 2 - strokeWidth / 2;
	const circumference = 2 * Math.PI * radius;

	let startOffset = 0;
	const chartSegments = data.map((item, index) => {
		const itemPercentage = item.value / totalExpense;
		const segmentLength = itemPercentage * circumference;

		const segment = {
			name: item.name,
			value: item.value,
			percentage: itemPercentage * 100,
			offset: startOffset,
			length: segmentLength,
			color: colors[index % colors.length],
		};

		startOffset += segmentLength;
		return segment;
	});

	return (
		<div className="w-full flex flex-col md:flex-row items-start justify-between gap-4">
			{/* Legend on the left side for larger screens, top for mobile */}
			<div className="w-full md:w-1/3 mb-3 md:mb-0">
				<div className="space-y-2">
					{chartSegments.map((segment, index) => {
						const percent = segment.percentage.toFixed(1);
						return (
							<div key={index} className="flex items-center justify-between">
								<div className="flex items-center">
									<span
										className="w-3 h-3 inline-block rounded-full mr-2"
										style={{ backgroundColor: segment.color }}
									></span>
									<span className="font-medium text-gray-700">{segment.name}</span>
								</div>
								<div className="flex items-center">
									<span className="text-gray-900 mr-2">
										{formatCurrency({ value: segment.value, currency, locale })}
									</span>
									<span className="text-gray-500">({percent}%)</span>
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{/* Chart on the right side or center */}
			<div className="relative flex-1 flex items-center justify-center">
				<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
					<circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f1f1" strokeWidth={strokeWidth} />

					{chartSegments.map((segment, index) => (
						<circle
							key={index}
							cx={size / 2}
							cy={size / 2}
							r={radius}
							fill="none"
							stroke={segment.color}
							strokeWidth={strokeWidth}
							strokeDasharray={`${segment.length} ${circumference}`}
							strokeDashoffset={-segment.offset}
							strokeLinecap="round"
						/>
					))}

					<circle cx={size / 2} cy={size / 2} r={radius - strokeWidth} fill="white" />
				</svg>

				{/* Center text - inside the svg */}
				<div className="absolute text-center">
					<div className="text-xl font-bold text-gray-900">
						{formatCurrency({ value: totalExpense, currency, locale })}
					</div>
					<div className="text-xs text-gray-500">Total</div>
				</div>
			</div>
		</div>
	);
}
