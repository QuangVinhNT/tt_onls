"use client";
import { Badge } from "@/components/ui/badge";
import { useCover } from "@/stores/useCover";
import { EllipsisVertical, Inbox } from "lucide-react";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";

interface IProps {
	category: string;
	setIsShowDeleteModal: Dispatch<SetStateAction<boolean>>;
}
const CategoryCard = (props: IProps) => {
	const [isShowOptions, setIsShowOptions] = useState(false);
	const optionRef = useRef<HTMLDivElement>(null);
	const { showCover } = useCover();
	const handleClickDelete = () => {
		showCover();
		props.setIsShowDeleteModal(true);
	};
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
	return (
		<div
			className={
				"flex items-center gap-4 border border-black/10 p-4 rounded-md lg:block cursor-pointer transition-all hover:bg-black/10"
			}
		>
			<div className={"flex-1"}>
				<h2 className={"uppercase font-semibold lg:text-2xl"}>
					{props.category}
				</h2>
				<p className={"hidden lg:block text-sm mb-4"}>
					High-end seating, tables, and storage solutions tailored for
					minimalist interiors.
				</p>
				<hr className={"hidden lg:block"} />
				<div className={"flex items-center justify-between lg:mt-2"}>
					<span className={"text-sm"}>
						<Inbox
							className={"hidden lg:inline-block mr-1"}
							size={16}
						/>
						{128} items
					</span>
					<Badge variant={"secondary"}>Active</Badge>
				</div>
			</div>
			<div
				className={"h-full my-auto relative"}
				ref={optionRef}
			>
				<EllipsisVertical
					className={"lg:hidden"}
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
	);
};

export default CategoryCard;
