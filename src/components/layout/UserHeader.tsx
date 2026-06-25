import { Heart, User } from "lucide-react";
import Link from "next/link";
const UserHeader = () => {
	return (
		<header
			className={
				"flex items-center justify-between p-4 bg-[#f9fafc] border-b border-b-black/10 fixed top-0 z-50 w-full"
			}
		>
			<div>
				<span className={"font-lobster text-2xl font-bold"}>TTOnline</span>
			</div>
			<div className={"flex items-center gap-4 md:gap-8"}>
				<Link href={"/"}>
					<Heart />
				</Link>
				<Link href={"/login"}>
					<User />
				</Link>
			</div>
		</header>
	);
};

export default UserHeader;
