"use client";
import { Badge } from "@/components/ui/badge";
import { useCover } from "@/stores/useCover";
import { Product } from "@/types/Product";
import { formatCurrencyVND } from "@/utils/formatCurrencyVND";
import toCapitalize from "@/utils/toCapitalize";
import { EllipsisVertical } from "lucide-react";
import Image from "next/image";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";

interface IProps {
	product: Product;
	setIsShowDeleteModal: Dispatch<SetStateAction<boolean>>;
}
const ProductCard = (props: IProps) => {
	const [isShowOptions, setIsShowOptions] = useState(false);
	const optionRef = useRef<HTMLDivElement>(null);
	const { showCover } = useCover();
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				optionRef.current &&
				!optionRef.current.contains(event.target as Node)
			) {
				setIsShowOptions(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);
	const handleClickDelete = () => {
		setIsShowOptions(false);
		props.setIsShowDeleteModal(true);
		showCover();
	};
	return (
		<>
			<div className={"mt-4 flex gap-4 border border-black/10 p-2 rounded-md"}>
				<Image
					src={props.product.images[0]}
					alt={`product ${props.product.id}`}
					width={100}
					height={100}
				/>
				<div className={"flex flex-col gap-1 flex-1"}>
					<h2 className={"font-semibold text-lg line-clamp-2"}>
						{props.product.productName}
					</h2>
					<span className={"text-sm"}>
						{toCapitalize(props.product.category)}
					</span>
					<div className={"text-sm mt-auto flex items-center justify-between"}>
						<span className={"font-bold"}>
							{formatCurrencyVND(props.product.price)}
						</span>
						<Badge variant={"secondary"}>Active</Badge>
					</div>
				</div>
				<div
					className={"h-full my-auto relative"}
					ref={optionRef}
				>
					<EllipsisVertical
						size={16}
						onClick={() => setIsShowOptions(true)}
					/>
					{isShowOptions && (
						<ul
							className={
								"absolute bg-white border border-black/10 right-0 top-full translate-y-2 font-semibold"
							}
						>
							<li
								className={"border-b border-black/10 px-6 py-1"}
								onClick={() => setIsShowOptions(false)}
							>
								Sửa
							</li>
							<li
								className={"px-6 py-1"}
								onClick={handleClickDelete}
							>
								Xóa
							</li>
						</ul>
					)}
				</div>
			</div>
		</>
	);
};

export default ProductCard;
