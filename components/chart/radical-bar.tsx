import { formatCurrency } from 'lib/formatter';

export interface SubscriptionData {
	name: string;
	price: number;
}

export interface RadialBarChartProps {
	data: SubscriptionData[];
	size?: number;
	barThickness?: number;
	gap?: number;
	colors?: string[];
	currency: string;
	locale: string;
	animate?: boolean;
}

export default function RadialBarChart({
	data,
	size = 240,
	barThickness = 12,
	gap = 2,
	colors = ['#10B981', '#0EA5E9', '#6366F1', '#EC4899'], // Default colors: green, blue, indigo, pink
	currency,
	locale,
	animate = true,
}: RadialBarChartProps) {
	// Calculate the total value for percentages
	const totalValue = data.reduce((sum, item) => sum + item.price, 0);

	// Calculate the center radius for all bars
	const radius = size / 2 - barThickness / 2;
	const circumference = 2 * Math.PI * radius;

	// Generate segments based on percentage of total
	let startAngle = 0; // Start from the top (12 o'clock position)
	const segments = data.map((item, index) => {
		// Calculate the proportion of the full circle this item should take
		const proportion = totalValue === 0 ? 0 : item.price / totalValue;
		const sweepAngle = proportion * 360;
		const arcLength = proportion * circumference;

		// Store the current startAngle for this segment
		const currentStartAngle = startAngle;

		// Update the startAngle for the next segment
		startAngle += sweepAngle;

		return {
			...item,
			proportion,
			startAngle: currentStartAngle,
			sweepAngle,
			arcLength,
			color: colors[index % colors.length],
		};
	});

	return (
		<div className="w-full flex flex-col md:flex-row items-start justify-between gap-4">
			{/* Legend on the left side for larger screens, top for mobile */}
			<div className="w-full md:w-1/3 mb-3 md:mb-0">
				<div className="space-y-2">
					{segments.map((segment, index) => (
						<div key={index} className="flex items-center justify-between">
							<div className="flex items-center">
								<div className="w-3 h-3 mr-2 rounded-full" style={{ backgroundColor: segment.color }} />
								<span className="font-medium text-gray-700">{segment.name}</span>
							</div>
							<div className="flex items-center">
								<span className="text-gray-900 mr-2">
									{formatCurrency({
										value: segment.price,
										currency,
										locale,
									})}
								</span>
								<span className="text-gray-500">({(segment.proportion * 100).toFixed(1)}%)</span>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Chart on the right or center */}
			<div className="relative flex-1 flex items-center justify-center">
				<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
					{segments.map((segment, index) => {
						// Calculate the SVG arc path
						const isLargeArc = segment.sweepAngle > 180 ? 1 : 0;

						// Convert angles to radians for calculations
						const startAngleRad = (segment.startAngle - 90) * (Math.PI / 180);
						const endAngleRad = (segment.startAngle + segment.sweepAngle - 90) * (Math.PI / 180);

						// Calculate start and end points
						const startX = size / 2 + radius * Math.cos(startAngleRad);
						const startY = size / 2 + radius * Math.sin(startAngleRad);
						const endX = size / 2 + radius * Math.cos(endAngleRad);
						const endY = size / 2 + radius * Math.sin(endAngleRad);

						// Create the arc path
						// For very small values, use a minimum size to ensure visibility
						if (segment.proportion < 0.01 && segment.proportion > 0) {
							// For very small values, draw a small segment (minimum 1% of circle)
							const minSweepAngle = 3.6; // 1% of 360 degrees
							const minEndAngleRad = (segment.startAngle + minSweepAngle - 90) * (Math.PI / 180);
							const minEndX = size / 2 + radius * Math.cos(minEndAngleRad);
							const minEndY = size / 2 + radius * Math.sin(minEndAngleRad);

							return (
								<path
									key={index}
									d={`M ${startX} ${startY} A ${radius} ${radius} 0 0 1 ${minEndX} ${minEndY}`}
									fill="none"
									stroke={segment.color}
									strokeWidth={barThickness}
									strokeLinecap="round"
									style={{
										transition: animate ? 'stroke-dasharray 1s ease-out' : undefined,
									}}
								/>
							);
						}

						// For zero values, don't draw anything
						if (segment.proportion === 0) {
							return null;
						}

						return (
							<path
								key={index}
								d={`M ${startX} ${startY} A ${radius} ${radius} 0 ${isLargeArc} 1 ${endX} ${endY}`}
								fill="none"
								strokeWidth={barThickness}
								strokeLinecap="round"
								style={{
									transition: animate ? 'stroke-dasharray 1s ease-out' : undefined,
								}}
							/>
						);
					})}

					{/* Center total value and label */}
					<text
						x="50%"
						y="48%"
						textAnchor="middle"
						dominantBaseline="middle"
						className="text-xl font-bold fill-gray-700"
					>
						{formatCurrency({
							value: totalValue,
							currency,
							locale,
						})}
					</text>
					<text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle" className="text-xs fill-gray-500">
						Total
					</text>
				</svg>
			</div>
		</div>
	);
}
