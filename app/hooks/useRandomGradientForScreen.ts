// hooks/useRandomGradientForScreen.ts
import { useGradientStore } from '../store/useGradientStore';

export const useRandomGradientForScreen = (screen: 'home' | 'assetWallet') => {
  const getRandomGradientForScreen = useGradientStore((state) => state.getRandomGradientForScreen);
  
  return getRandomGradientForScreen(screen);
};