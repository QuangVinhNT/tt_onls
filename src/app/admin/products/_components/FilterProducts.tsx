import FilterBadgeButton from "@/components/ui/FilterBadgeButton";
import toCapitalize from '@/utils/toCapitalize';

const categories: string[] = [
	"lighting",
	"seating",
	"organization",
	"clothes",
	"books",
];

const FilterProducts = () => {
	return (
		<div className={"mt-4 px-4 flex items-center gap-1.5 flex-wrap lg:hidden"}>
			<FilterBadgeButton
				label={"All"}
				variant={"default"}
        className={'normal-case!'}
			/>
			{categories.map((category, idx) => (
				<FilterBadgeButton
					key={idx}
					label={toCapitalize(category)}
					variant={"outline"}
          className={'normal-case!'}
				/>
			))}
		</div>
	);
};

export default FilterProducts;
