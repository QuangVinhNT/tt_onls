"use client";
import { Button } from "@/components/ui/button";
import { ListSortDescending, Plus } from "lucide-react";
import { useState } from "react";
import AddCategoryModal from "./AddCategoryModal";
import { useCover } from '@/stores/useCover';

const FunctionalTab = () => {
	const [isShowAddModal, setIsShowAddModal] = useState(false);
	const {showCover} = useCover();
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
				<Button
					variant={"outline"}
					className={"cursor-pointer"}
				>
					<ListSortDescending /> <span>Sắp xếp</span>
				</Button>
			</section>
			{isShowAddModal && <AddCategoryModal setIsShowAddModal={setIsShowAddModal}/>}
		</>
	);
};

export default FunctionalTab;
