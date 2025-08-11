import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UploadedImage {
  uri: string;
  name: string;
  type: string;
  id: string;
}

type ImageStore = {
  uploadedImages: UploadedImage[];
  setUploadedImages: (image: UploadedImage) => void;
  removeUploadedImage: (id: string) => void;
  resetUploadedImages: () => void;
};

export const useImageStore = create(
  persist<ImageStore>(
    (set, get) => ({
      uploadedImages: [],

      setUploadedImages: (image) =>
        set({
          uploadedImages: [...get().uploadedImages, image],
        }),

      removeUploadedImage: (id) =>
        set({
          uploadedImages: get().uploadedImages.filter((img) => img.id !== id),
        }),

      resetUploadedImages: () => set({ uploadedImages: [] }),
    }),
    {
      name: 'image-store',
      storage: AsyncStorage,
    }
  )
);
