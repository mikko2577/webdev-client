import {create} from "zustand";

type ConterStore = {
	count: number;
	up: () => void;
	donw: () => void;
};

export const useCounterStore = create<CounterStore>((set)=>({
	count: 7,
	up: () => set((state)=>({count: state.count + 1})),
	down: () => set((state)=>({count: state.count - 1})),
}));