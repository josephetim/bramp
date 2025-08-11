import { create } from 'zustand';

type SuccessfulOnboardedUser = {
    isUserOnboarded: boolean;
    setIsUserOnboarded: (value: boolean) => void
}

export const useAuthStore = create<SuccessfulOnboardedUser>((set) => ({
    isUserOnboarded: false,
    setIsUserOnboarded: (value) => set({isUserOnboarded: value})
}))