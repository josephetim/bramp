// stores/useGradientStore.ts
import { create } from 'zustand';
import { gradientList } from '../utils/colors/gradientColors';

type ScreenName = 'home' | 'assetWallet';

type GradientStore = {
  gradients: Record<ScreenName, string[]>;
  setGradientForScreen: (screen: ScreenName, gradient: string[]) => void;
  getGradientForScreen: (screen: ScreenName) => string[];
  getRandomGradientForScreen: (screen: ScreenName) => string[];
};

export const useGradientStore = create<GradientStore>((set, get) => ({
  gradients: {
    home: gradientList[Math.floor(Math.random() * gradientList.length)], // default
    assetWallet: gradientList[Math.floor(Math.random() * gradientList.length)], // default
  },
  
  setGradientForScreen: (screen, gradient) =>
    set((state) => ({
      gradients: { ...state.gradients, [screen]: gradient },
    })),
    
  getGradientForScreen: (screen) => get().gradients[screen],
  
  getRandomGradientForScreen: (screen) => {
    const current = get().gradients[screen];
    
    // If no gradient exists for this screen, set a random one
    if (!current || current.length === 0) {
      const randomGradient = gradientList[Math.floor(Math.random() * gradientList.length)];
      get().setGradientForScreen(screen, randomGradient);
      return randomGradient;
    }
    
    return current;
  },
}));