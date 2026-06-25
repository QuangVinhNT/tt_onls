import AdminHeader from "@/components/layout/AdminHeader";
import AdminNavigation from "@/components/layout/AdminNavigation";
import AdminSidebar from "@/components/layout/AdminSidebar";
import Cover from "@/components/ui/Cover";
import React from "react";

const AdminLayout = ({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) => {
	return (
		<div className={"md:flex relative"}>
			<Cover />
			<AdminSidebar />
			<div className={"md:flex-1"}>
				<AdminHeader />
				{children}
			</div>
			<AdminNavigation />
		</div>
	);
};

export default AdminLayout;
