import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import toCapitalize from "@/utils/toCapitalize";
import FilterBadgeButton from "../../../components/ui/FilterBadgeButton";

const categories: string[] = [
	"lighting",
	"seating",
	"organization",
	"clothes",
	"books",
];

const FilterSection = () => {
	return (
		<>
			<div
				className={"mt-4 px-4 flex items-center gap-1.5 flex-wrap lg:hidden"}
			>
				<FilterBadgeButton
					label={"all"}
					variant={"default"}
				/>
				{categories.map((category, idx) => (
					<FilterBadgeButton
						key={idx}
						label={category}
						variant={"outline"}
					/>
				))}
			</div>
			<div className={"hidden lg:block w-full"}>
				<h1 className={"pb-1 font-semibold text-lg"}>Danh mục</h1>
				<hr />
				<div className={"pt-4 flex flex-col gap-2"}>
					{categories.map((category, idx) => (
						<FieldGroup
							key={idx}
							className={"w-fit"}
						>
							<Field orientation={"horizontal"}>
								<Checkbox
									id={`cate-checkbox-${idx}`}
									className={"cursor-pointer"}
								/>
								<FieldLabel
									htmlFor={`cate-checkbox-${idx}`}
									className={"cursor-pointer w-fit font-normal"}
								>
									{toCapitalize(category)}
								</FieldLabel>
							</Field>
						</FieldGroup>
					))}
				</div>
			</div>
		</>
	);
};

export default FilterSection;
