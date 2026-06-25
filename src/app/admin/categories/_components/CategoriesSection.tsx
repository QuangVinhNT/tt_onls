"use client";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";
import CategoryCard from "./CategoryCard";
import { useState } from "react";
import DeleteCategoryModal from "./DeleteCategoryModal";

const categories: string[] = [
	"lighting",
	"seating",
	"organization",
	"clothes",
	"books",
];
const CategoriesSection = () => {
	const [isShowDeleteModal, setIsShowDeleteModal] = useState(false);
	return (
		<>
			<section className={"mt-4"}>
				<div className={"flex flex-col gap-4 lg:grid lg:grid-cols-2"}>
					{categories.map((category, idx) => (
						<CategoryCard
							key={idx}
							category={category}
							setIsShowDeleteModal={setIsShowDeleteModal}
						/>
					))}
				</div>
				<Button
					variant={"outline"}
					className={"mt-4 flex items-center mx-auto lg:hidden"}
				>
					<span>Xem thêm</span>
					<ChevronDown />
				</Button>
				<Pagination className={"hidden lg:block mt-4"}>
					<PaginationContent className={"justify-center"}>
						<PaginationItem>
							<PaginationPrevious href="#" />
						</PaginationItem>
						<PaginationItem>
							<PaginationLink href="#">1</PaginationLink>
						</PaginationItem>
						<PaginationItem>
							<PaginationLink
								href="#"
								isActive
							>
								2
							</PaginationLink>
						</PaginationItem>
						<PaginationItem>
							<PaginationLink href="#">3</PaginationLink>
						</PaginationItem>
						<PaginationItem>
							<PaginationEllipsis />
						</PaginationItem>
						<PaginationItem>
							<PaginationNext href="#" />
						</PaginationItem>
					</PaginationContent>
				</Pagination>
			</section>
			{isShowDeleteModal && <DeleteCategoryModal setIsShowDeleteModal={setIsShowDeleteModal}/>}
		</>
	);
};

export default CategoriesSection;
