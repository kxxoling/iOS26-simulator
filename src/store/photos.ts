import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Photo {
  id: string;
  src: string; // data URL or gradient id
  time: number;
  kind: "camera" | "gradient";
  label?: string;
}

interface PhotosState {
  photos: Photo[];
  addPhoto: (src: string) => void;
  removePhoto: (id: string) => void;
}

const seedGradients = [
  { c1: "#0a84ff", c2: "#5e5ce6" },
  { c1: "#ff375f", c2: "#bf5af2" },
  { c1: "#30d158", c2: "#66d4cf" },
  { c1: "#ff9f0a", c2: "#ff453a" },
  { c1: "#1c2c4d", c2: "#0a84ff" },
  { c1: "#bf5af2", c2: "#5e5ce6" },
];

const seedPhotos: Photo[] = seedGradients.map((g, i) => ({
  id: `seed-${i}`,
  src: `${g.c1}|${g.c2}`,
  time: Date.now() - (seedGradients.length - i) * 86400000,
  kind: "gradient",
  label: "示例",
}));

export const usePhotosStore = create<PhotosState>()(
  persist(
    (set) => ({
      photos: seedPhotos,
      addPhoto: (src) =>
        set((s) => ({
          photos: [
            { id: `cam-${Date.now()}`, src, time: Date.now(), kind: "camera" },
            ...s.photos,
          ],
        })),
      removePhoto: (id) =>
        set((s) => ({ photos: s.photos.filter((p) => p.id !== id) })),
    }),
    { name: "ios26-photos" }
  )
);
