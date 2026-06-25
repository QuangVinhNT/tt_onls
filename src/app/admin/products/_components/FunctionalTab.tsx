"use client";
import { Button } from "@/components/ui/button";
import { Filter, ListSortDescending, Plus } from "lucide-react";
import AddProductModal from "./AddProductModal";
import { useState } from "react";
import { useCover } from "@/stores/useCover";

const FunctionalTab = () => {
	const [isShowAddModal, setIsShowAddModal] = useState(false);
	const { showCover } = useCover();
	const handleOpenModal = () => {
		setIsShowAddModal(true);
		showCover();
	};
	return (
		<>
			<section className={"flex items-center justify-between mt-4"}>
				<Button
					variant={"default"}
					className={"md:hidden"}
					onClick={handleOpenModal}
				>
					<Plus /> <span>Thêm</span>
				</Button>
				<div className={"flex items-center gap-2"}>
					<Button
						variant={"outline"}
						className={"cursor-pointer"}
					>
						<Filter /> <span>Bộ lọc</span>
					</Button>
					<Button
						variant={"outline"}
						className={"cursor-pointer"}
					>
						<ListSortDescending /> <span>Sắp xếp</span>
					</Button>
				</div>
			</section>
			{isShowAddModal && (
				<AddProductModal setIsShowAddModal={setIsShowAddModal} />
			)}
		</>
	);
};

export default FunctionalTab;
