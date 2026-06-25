import { create } from "zustand";

interface CoverState {
	isShowCover: boolean;
	showCover: () => void;
	closeCover: () => void;
}

export const useCover = create<CoverState>((set) => ({
	isShowCover: false,
	showCover: () => set(() => ({ isShowCover: true })),
	closeCover: () => set(() => ({ isShowCover: false })),
}));
