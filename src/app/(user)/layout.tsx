import UserFooter from '@/components/layout/UserFooter';
import UserHeader from '@/components/layout/UserHeader';

export default function UserLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			<UserHeader />
			{children}
			<UserFooter />
		</>
	);
}
