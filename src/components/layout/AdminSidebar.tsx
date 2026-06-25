"use client";
import {
	Archive,
	Box,
	LayoutDashboard,
	LogOut,
	Plus,
	Shapes,
	Users,
} from "lucide-react";
import Link from "next/link";
import { ReactNode, useState } from "react";
import { Button } from "../ui/button";
import { usePathname } from "next/navigation";
import AddProductModal from "@/app/admin/products/_components/AddProductModal";
import AddCategoryModal from "@/app/admin/categories/_components/AddCategoryModal";
import { useCover } from "@/stores/useCover";
const menuItems: { icon: ReactNode; label: string; href: string }[] = [
	{
		icon: <LayoutDashboard />,
		label: "Dashboard",
		href: "/admin",
	},
	{
		icon: <Archive />,
		label: "Sản phẩm",
		href: "/admin/products",
	},
	{
		icon: <Shapes />,
		label: "Danh mục",
		href: "/admin/categories",
	},
	{
		icon: <Users />,
		label: "Người dùng",
		href: "/admin/users",
	},
];
const AdminSidebar = () => {
	const [isShowAddProductModal, setIsShowAddProductModal] = useState(false);
	const [isShowAddCategoryModal, setIsShowAddCategoryModal] = useState(false);
	const pathname = usePathname();
	const { showCover } = useCover();
	const handleClickAddProduct = () => {
		showCover();
		setIsShowAddProductModal(true);
	};
	const handleClickAddCategory = () => {
		showCover();
		setIsShowAddCategoryModal(true);
	};
	return (
		<>
			<div
				className={
					"w-60 bg-[#f9fafc] flex-col h-screen hidden md:flex fixed left-0"
				}
			>
				<div className={"flex items-center gap-2 justify-center py-4"}>
					<Box />
					<div className={"flex flex-col"}>
						<span className={"text-2xl font-lobster"}>TT Online</span>
						<span className={"text-xs"}>Management Suite</span>
					</div>
				</div>
				{pathname === "/admin/products" && (
					<Button
						className={"flex items-center mx-auto mt-4 cursor-pointer"}
						onClick={handleClickAddProduct}
					>
						<Plus /> Thêm sản phẩm
					</Button>
				)}
				{pathname === "/admin/categories" && (
					<Button
						className={"flex items-center mx-auto mt-4 cursor-pointer"}
						onClick={handleClickAddCategory}
					>
						<Plus /> Thêm danh mục
					</Button>
				)}
				{pathname === "/admin/users" && (
					<Button className={"flex items-center mx-auto mt-4 cursor-pointer"}>
						<Plus /> Thêm người dùng
					</Button>
				)}
				<nav className={"mt-8 flex flex-col text-sm"}>
					{menuItems.map((item, idx) => (
						<Link
							href={item.href}
							key={idx}
							className={`flex items-center gap-2 hover:bg-primary hover:text-white py-4 pl-4 transition-all ${item.href === pathname && "bg-primary text-white font-semibold"}`}
						>
							{item.icon}
							<span>{item.label}</span>
						</Link>
					))}
				</nav>
				<Button
					variant={"destructive"}
					className={"mt-auto flex items-center mx-auto mb-4 cursor-pointer"}
				>
					<LogOut />
					<span>Đăng xuất</span>
				</Button>
			</div>
			{isShowAddProductModal && (
				<AddProductModal setIsShowAddModal={setIsShowAddProductModal} />
			)}
			{isShowAddCategoryModal && (
				<AddCategoryModal setIsShowAddModal={setIsShowAddCategoryModal} />
			)}
		</>
	);
};

export default AdminSidebar;
