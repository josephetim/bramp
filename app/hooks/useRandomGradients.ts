// hooks/useRandomGradient.ts
import { useEffect } from 'react';
import { useGradientStore } from '../store/useGradientStore';

export const useRandomGradient = () => {
  const gradient = useGradientStore((state) => state.gradient);
  const setRandomGradient = useGradientStore((state) => state.setRandomGradient);

  useEffect(() => {
    setRandomGradient(); // sets a new one on mount
  }, []);

  return gradient;
};
