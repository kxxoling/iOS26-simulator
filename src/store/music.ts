import { create } from "zustand";

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // seconds
  color: string; // gradient base
  color2: string;
}

interface MusicState {
  playlist: Track[];
  currentIndex: number;
  playing: boolean;
  position: number; // seconds
  repeat: "off" | "all" | "one";
  shuffle: boolean;
  queue: number[]; // shuffled order

  play: () => void;
  pause: () => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (sec: number) => void;
  setPosition: (sec: number) => void;
  selectTrack: (index: number) => void;
  toggleRepeat: () => void;
  toggleShuffle: () => void;
}

export const tracks: Track[] = [
  {
    id: "t1",
    title: "液态梦境",
    artist: "Aurora Skies",
    album: "Liquid Glass",
    duration: 213,
    color: "#5e5ce6",
    color2: "#bf5af2",
  },
  {
    id: "t2",
    title: "霓虹脉冲",
    artist: "Neon Pulse",
    album: "Midnight City",
    duration: 198,
    color: "#0a84ff",
    color2: "#40c8e0",
  },
  {
    id: "t3",
    title: "海岸线",
    artist: "Coastline",
    album: "Summer Tide",
    duration: 245,
    color: "#30d158",
    color2: "#66d4cf",
  },
  {
    id: "t4",
    title: "琥珀光",
    artist: "Amber Light",
    album: "Golden Hour",
    duration: 187,
    color: "#ff9f0a",
    color2: "#ff375f",
  },
  {
    id: "t5",
    title: "深海回声",
    artist: "Deep Echo",
    album: "Abyss",
    duration: 268,
    color: "#1c2c4d",
    color2: "#0a84ff",
  },
  {
    id: "t6",
    title: "玻璃心",
    artist: "Glass Heart",
    album: "Crystalline",
    duration: 224,
    color: "#ff375f",
    color2: "#bf5af2",
  },
];

export const useMusicStore = create<MusicState>((set) => ({
  playlist: tracks,
  currentIndex: 0,
  playing: false,
  position: 0,
  repeat: "off",
  shuffle: false,
  queue: tracks.map((_, i) => i),

  play: () => set({ playing: true }),
  pause: () => set({ playing: false }),
  toggle: () => set((s) => ({ playing: !s.playing })),
  next: () =>
    set((s) => {
      const order = s.shuffle ? s.queue : s.playlist.map((_, i) => i);
      const pos = order.indexOf(s.currentIndex);
      if (s.repeat === "one") return { position: 0, playing: true };
      const nextPos = (pos + 1) % order.length;
      return {
        currentIndex: order[nextPos],
        position: 0,
        playing: true,
      };
    }),
  prev: () =>
    set((s) => {
      if (s.position > 3) return { position: 0 };
      const order = s.shuffle ? s.queue : s.playlist.map((_, i) => i);
      const pos = order.indexOf(s.currentIndex);
      const prevPos = (pos - 1 + order.length) % order.length;
      return { currentIndex: order[prevPos], position: 0, playing: true };
    }),
  seek: (sec) => set({ position: Math.max(0, sec) }),
  setPosition: (sec) => set({ position: sec }),
  selectTrack: (index) => set({ currentIndex: index, position: 0, playing: true }),
  toggleRepeat: () =>
    set((s) => ({
      repeat:
        s.repeat === "off" ? "all" : s.repeat === "all" ? "one" : "off",
    })),
  toggleShuffle: () =>
    set((s) => {
      if (!s.shuffle) {
        const order = s.playlist.map((_, i) => i);
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        return { shuffle: true, queue: order };
      }
      return { shuffle: false, queue: s.playlist.map((_, i) => i) };
    }),
}));

// helper hook to get current track
export function useCurrentTrack(): Track {
  return useMusicStore((s) => s.playlist[s.currentIndex]);
}
