"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const BackButton = () => {
	const router = useRouter();
	return (
		<button
			className={"flex items-center gap-2 mb-4 cursor-pointer group"}
			onClick={() => router.back()}
		>
			<ArrowLeft size={16} /> <span className={"group-hover:underline"}>Trở về trang trước</span>
		</button>
	);
};

export default BackButton;
