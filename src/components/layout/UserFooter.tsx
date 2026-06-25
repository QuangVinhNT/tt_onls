import Link from "next/link";

const footerMenus: { label: string; href: string }[] = [
	{
		label: "Privacy Policy",
		href: "/",
	},
	{
		label: "Terms of Service",
		href: "/",
	},
	{
		label: "Contact",
		href: "/",
	},
];

const UserFooter = () => {
	return (
		<footer className={'mt-4 px-4 pt-16 border-t border-black/10'}>
			<div className={"md:flex justify-between"}>
				<h1 className={'text-2xl font-bold font-lobster'}>TT Online</h1>
				<div className={'flex items-center gap-4 text-sm mt-2 mb-4 font-medium md:gap-8'}>
					{footerMenus.map((item, idx) => (
						<Link
							href={item.href}
							key={idx}
							className={"hover:underline"}
						>
							{item.label}
						</Link>
					))}
				</div>
			</div>
      <hr />
			<p className={'text-center text-sm py-4'}>© 2026 Made by Moppie. All rights reserved.</p>
		</footer>
	);
};

export default UserFooter;
