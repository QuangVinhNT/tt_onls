import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupText,
	InputGroupTextarea,
} from "@/components/ui/input-group";
import { useCover } from "@/stores/useCover";
import { X } from "lucide-react";
import { Dispatch, SetStateAction } from "react";
interface IProps {
	setIsShowAddModal: Dispatch<SetStateAction<boolean>>;
}
const AddCategoryModal = (props: IProps) => {
	const { closeCover } = useCover();
	const handleCloseModal = () => {
		closeCover();
		props.setIsShowAddModal(false);
	};
	return (
		<form
			className={
				"bg-white fixed z-70 w-10/12 border left-1/2 top-1/2 -translate-1/2 p-4 rounded-md"
			}
		>
			<div
				className={
					"flex items-center justify-between border-b border-black/10 pb-2"
				}
			>
				<h1 className={"font-lobster text-xl"}>Thêm danh mục</h1>
				<X
					size={20}
					onClick={handleCloseModal}
				/>
			</div>
			<div className={"pt-4"}>
				<div>
					<h2 className={"uppercase text-sm font-semibold pb-1"}>
						General information
					</h2>
					<hr />
					<Field className={"pt-2 gap-1"}>
						<FieldLabel>Tên danh mục</FieldLabel>
						<Input
							placeholder={"Nhập tên danh mục..."}
							className={"text-sm"}
						/>
					</Field>
					<Field className={"pt-2 gap-1"}>
						<FieldLabel>Mô tả danh mục</FieldLabel>
						<InputGroup>
							<InputGroupTextarea
                className={'text-sm max-h-40'}
								placeholder="Nhập mô tả danh mục..."
							/>
							<InputGroupAddon align="block-end">
								<InputGroupText>0/280</InputGroupText>
							</InputGroupAddon>
						</InputGroup>
					</Field>
				</div>
			</div>
			<div className={"mt-8 flex items-center justify-end gap-2"}>
				<Button
					variant={"outline"}
					onClick={handleCloseModal}
				>
					Hủy
				</Button>
				<Button value={"default"}>Thêm</Button>
			</div>
		</form>
	);
};

export default AddCategoryModal;
