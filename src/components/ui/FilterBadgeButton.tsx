import { ReactNode } from 'react';

interface IProps {
	variant?: "default" | "outline" | "disable";
	affix?: ReactNode;
	label: string;
	className?: string;
}
const FilterBadgeButton = (props: IProps) => {
	return (
		<button className={`flex items-center gap-1 border border-primary rounded-full px-2.5 py-1 text-sm uppercase font-semibold ${props.variant === 'default' && 'bg-primary text-white'} ${props.variant === 'disable' && 'bg-[#eceef0] text-gray-400 border-[#eceef0]! font-normal!'} ${props.className}`} disabled={props.variant === 'disable'}>
			{props.affix && props.affix}
			{props.label}
		</button>
	);
};

export default FilterBadgeButton;
