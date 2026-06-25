"use client";
import { Button } from "@/components/ui/button";
import { useCover } from "@/stores/useCover";
import { Trash2, X } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface IProps {
	setIsShowDeleteModal: Dispatch<SetStateAction<boolean>>;
}

const DeleteProductModal = (props: IProps) => {
	const { closeCover } = useCover();
	const handleCloseModal = () => {
		props.setIsShowDeleteModal(false);
		closeCover();
	};
	return (
		<div
			className={
				"bg-white fixed top-1/2 left-1/2 -translate-1/2 w-10/12 p-4 z-70"
			}
		>
			<div className={"flex items-center justify-between pb-1"}>
				<h2 className={"font-lobster text-xl"}>Thông báo</h2>
				<X
					size={20}
					onClick={handleCloseModal}
				/>
			</div>
			<hr />
			<div className={"pt-4"}>
				<p>
					Bạn chắc chắn muốn{" "}
					<span className={"font-semibold text-red-500"}>xóa</span> sản phẩm{" "}
					<span className={"font-semibold"}>{"Chair"}</span>?
				</p>
			</div>
			<div className={"flex items-center justify-end gap-2 mt-4"}>
				<Button
					variant={"outline"}
					onClick={handleCloseModal}
				>
					Hủy
				</Button>
				<Button
					className={"flex items-center"}
					variant={"destructive"}
				>
					<Trash2 />
					Xác nhận
				</Button>
			</div>
		</div>
	);
};

export default DeleteProductModal;
