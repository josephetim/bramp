import { create } from 'zustand';

type HelpUtilityModalState = {
    visibility: boolean;
    setVisibility: (value: boolean) => void
}

export const useUtilityStore = create<HelpUtilityModalState>((set) => ({
    visibility: false,
    setVisibility: (value) => set({visibility: value})
}))