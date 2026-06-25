"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useCover } from "@/stores/useCover";
import { X } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface IProps {
	setIsShowAddModal: Dispatch<SetStateAction<boolean>>;
}

const AddProductModal = (props: IProps) => {
	const { closeCover } = useCover();
	const handleCloseModal = () => {
		props.setIsShowAddModal(false);
		closeCover();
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
				<h1 className={"font-lobster text-xl"}>Thêm sản phẩm</h1>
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
						<FieldLabel>Tên sản phẩm</FieldLabel>
						<Input
							placeholder={"Nhập tên sản phẩm..."}
							className={"text-sm"}
						/>
					</Field>
					<div className={"lg:flex items-center gap-4"}>
						<Field className={"pt-2 gap-1"}>
							<FieldLabel>Danh mục</FieldLabel>
							<Select>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Chọn danh mục" />
								</SelectTrigger>
								<SelectContent className={"z-70"}>
									<SelectGroup>
										<SelectLabel>Danh mục</SelectLabel>
										<SelectItem value="apple">Clothes</SelectItem>
										<SelectItem value="banana">Lighting</SelectItem>
										<SelectItem value="blueberry">Seating</SelectItem>
									</SelectGroup>
								</SelectContent>
							</Select>
						</Field>
						<Field className={"pt-2 gap-1"}>
							<FieldLabel>Giá chuẩn</FieldLabel>
							<InputGroup>
								<InputGroupInput
									placeholder={"Nhập giá chuẩn..."}
									className={"text-sm"}
								/>
								<InputGroupAddon align={"inline-end"}>
									<span>₫</span>
								</InputGroupAddon>
							</InputGroup>
						</Field>
					</div>
					<Field className={"pt-2 gap-1"}>
						<FieldLabel>Link affiliate</FieldLabel>
						<Input
							placeholder={"Nhập link affiliate..."}
							className={"text-sm"}
						/>
					</Field>
				</div>
				<div className={"mt-4"}>
					<h2 className={"uppercase text-sm font-semibold pb-1"}>Media</h2>
					<hr />
					<Field className={"mt-2"}>
						<Input
							id="picture"
							type="file"
							accept={"image/*"}
						/>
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

export default AddProductModal;
