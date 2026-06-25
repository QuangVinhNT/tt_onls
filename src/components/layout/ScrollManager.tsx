"use client";
import { useCover } from "@/stores/useCover";
import { useEffect } from "react";

const ScrollManager = () => {
	const { isShowCover } = useCover();
	useEffect(() => {
		if (isShowCover) {
			document.body.classList.add("overflow-hidden");
		} else {
			document.body.classList.remove("overflow-hidden");
		}
		return () => {
			document.body.classList.remove("overflow-hidden");
		};
	}, [isShowCover]);
	return null;
};

export default ScrollManager;
