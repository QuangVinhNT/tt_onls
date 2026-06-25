"use client";

import { useCover } from "@/stores/useCover";

const Cover = () => {
	const { isShowCover } = useCover();
	return isShowCover ? (
		<div
			className={"fixed top-0 left-0 right-0 bottom-0 z-60 bg-black/20"}
		></div>
	) : null;
};

export default Cover;
