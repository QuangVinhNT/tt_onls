'use client'
import { Box, LayoutDashboard, Shapes, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { ReactNode } from "react";

const menuItems: { icon: ReactNode; label: string; href: string }[] = [
	{
		icon: <LayoutDashboard />,
		label: "Dashboard",
		href: "/admin",
	},
	{
		icon: <Box />,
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
const AdminNavigation = () => {
  const pathname = usePathname()
	return (
		<nav className={"flex items-center fixed bottom-0 w-full border-t border-black/10 bg-white md:hidden"}>
			{menuItems.map((item, idx) => (
				<Link
					key={idx}
					href={item.href}
          className={`flex-1 flex flex-col items-center gap-1 py-2 border-t-2 ${item.href === pathname ? 'border-black' : 'border-transparent'}`}
				>
					{item.icon}
					<span className={`text-xs ${item.href === pathname && 'font-bold'}`}>{item.label}</span>
				</Link>
			))}
		</nav>
	);
};

export default AdminNavigation;
