"use client";
import { Bell, Menu } from "lucide-react";
import { usePathname } from "next/navigation";

const pathnameHeaders: { path: string; header: string }[] = [
	{
		path: "/admin",
		header: "Dashboard",
	},
	{
		path: "/admin/products",
		header: "Products",
	},
	{
		path: "/admin/categories",
		header: "Categories",
	},
	{
		path: "/admin/users",
		header: "Users",
	},
];

const AdminHeader = () => {
	const pathname = usePathname();
	return (
		<header
			className={
				"bg-white flex items-center justify-between p-4 fixed top-0 right-0 w-full border-b border-black/10 md:w-[calc(100%-240px)]"
			}
		>
			<div className={"flex items-center gap-4"}>
				<Menu className={"md:hidden"} />
				<span className={"font-lobster text-2xl"}>
					{pathnameHeaders.find((value) => value.path === pathname)?.header}
				</span>
			</div>
			<div>
				<Bell />
			</div>
		</header>
	);
};

export default AdminHeader;
