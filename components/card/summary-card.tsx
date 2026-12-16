import React, { memo } from 'react';

import { Card, CardContent, CardHeader, CardTitle } from 'components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from 'components/ui/tooltip';

import { toNumber } from 'lib/formatter';

type Summary = { title: String; data: any; icon?: any; tooltip?: string; info?: any };

interface SummaryCardProps {
	title: string;
	data: any;
	icon?: React.ElementType;
	tooltip?: string;
	infoValue?: React.FC<{ value: number }>;
	iconColor?: string;
	textColor?: string;
}

const IconWithTooltip = memo(
	({ Icon, tooltip, iconColor }: { Icon: React.ElementType; tooltip: string; iconColor?: string }) => (
		<Tooltip>
			<TooltipTrigger asChild>
				<Icon style={{ color: iconColor }} className="absolute right-3 top-1 h-4 w-4" />
			</TooltipTrigger>
			<TooltipContent className="normal-case bg-white text-gray-900 shadow-lg" side="bottom">
				{tooltip}
			</TooltipContent>
		</Tooltip>
	)
);

IconWithTooltip.displayName = 'IconWithTooltip';

export default function SummaryCard({
	title,
	data,
	icon: Icon,
	tooltip = '',
	infoValue: Info,
	iconColor,
	textColor,
}: SummaryCardProps) {
	return (
		<Card className="relative shadow-md hover:shadow-lg transition-all duration-300 hover:transform hover:scale-[1.02] rounded-xl bg-white border-none">
			<CardHeader className="pb-0">
				<CardTitle className="text-xs font-semibold uppercase text-gray-600">
					{title}
					{Info ? <Info value={data} /> : null}
				</CardTitle>
			</CardHeader>
			<CardContent>
				<p
					title={data}
					className={`mt-1 overflow-hidden text-ellipsis whitespace-nowrap text-2xl font-extrabold tabular-nums ${textColor ? textColor : data >= 0 ? 'text-green-600' : 'text-red-500'}`}
				>
					{data ? toNumber(data) : '0'}
				</p>
				{Icon && tooltip ? (
					<IconWithTooltip Icon={Icon} tooltip={tooltip} iconColor={iconColor} />
				) : Icon ? (
					<Icon style={{ color: iconColor }} className="absolute right-3 top-1 h-4 w-4" />
				) : null}
			</CardContent>
		</Card>
	);
}
