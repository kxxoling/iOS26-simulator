import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AppNotification {
  id: string;
  appId: string;
  appName: string;
  title: string;
  body: string;
  time: number;
}

interface SystemState {
  // Lock & boot
  booted: boolean;
  locked: boolean;

  // Display
  darkMode: boolean;
  brightness: number; // 0..1
  wallpaperId: string;
  reducedMotion: boolean;

  // Connectivity
  airplane: boolean;
  wifi: boolean;
  bluetooth: boolean;
  cellular: boolean;

  // Hardware toggles
  flashlight: boolean;
  orientationLocked: boolean;

  // Audio
  volume: number; // 0..1

  // Overlays
  controlCenterOpen: boolean;
  notificationCenterOpen: boolean;
  siriOpen: boolean;
  spotlightOpen: boolean;

  // App management
  activeApp: string | null; // app id
  appStack: string[]; // for back navigation
  editingHome: boolean;

  // Notifications
  notifications: AppNotification[];

  // Actions
  setBooted: (v: boolean) => void;
  lock: () => void;
  unlock: () => void;

  toggle: (
    key:
      | "darkMode"
      | "airplane"
      | "wifi"
      | "bluetooth"
      | "cellular"
      | "flashlight"
      | "orientationLocked"
      | "reducedMotion"
      | "editingHome"
  ) => void;
  set: (
    key: "brightness" | "volume" | "wallpaperId",
    value: number | string
  ) => void;

  openControlCenter: () => void;
  closeControlCenter: () => void;
  openNotificationCenter: () => void;
  closeNotificationCenter: () => void;
  openSiri: () => void;
  closeSiri: () => void;
  openSpotlight: () => void;
  closeSpotlight: () => void;

  openApp: (id: string) => void;
  closeApp: () => void;
  goToHome: () => void;

  pushNotification: (n: Omit<AppNotification, "id" | "time">) => void;
  clearNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

export const useSystemStore = create<SystemState>()(
  persist(
    (set) => ({
      booted: false,
      locked: true,

      darkMode: false,
      brightness: 0.85,
      wallpaperId: "aurora",
      reducedMotion: false,

      airplane: false,
      wifi: true,
      bluetooth: true,
      cellular: true,

      flashlight: false,
      orientationLocked: true,

      volume: 0.6,

      controlCenterOpen: false,
      notificationCenterOpen: false,
      siriOpen: false,
      spotlightOpen: false,

      activeApp: null,
      appStack: [],
      editingHome: false,

      notifications: [],

      setBooted: (v) => set({ booted: v }),
      lock: () =>
        set({
          locked: true,
          activeApp: null,
          appStack: [],
          controlCenterOpen: false,
          notificationCenterOpen: false,
          siriOpen: false,
          spotlightOpen: false,
        }),
      unlock: () => set({ locked: false }),

      toggle: (key) => set((s) => ({ [key]: !s[key] }) as Partial<SystemState>),

      set: (key, value) =>
        set({ [key]: value } as Partial<SystemState>),

      openControlCenter: () =>
        set({ controlCenterOpen: true, notificationCenterOpen: false }),
      closeControlCenter: () => set({ controlCenterOpen: false }),
      openNotificationCenter: () =>
        set({ notificationCenterOpen: true, controlCenterOpen: false }),
      closeNotificationCenter: () => set({ notificationCenterOpen: false }),
      openSiri: () => set({ siriOpen: true }),
      closeSiri: () => set({ siriOpen: false }),
      openSpotlight: () => set({ spotlightOpen: true }),
      closeSpotlight: () => set({ spotlightOpen: false }),

      openApp: (id) =>
        set((s) => ({
          activeApp: id,
          appStack: s.activeApp
            ? [...s.appStack, s.activeApp]
            : s.appStack,
          spotlightOpen: false,
        })),
      closeApp: () =>
        set((s) => {
          const stack = [...s.appStack];
          const prev = stack.pop();
          return { activeApp: prev ?? null, appStack: stack };
        }),
      goToHome: () => set({ activeApp: null, appStack: [] }),

      pushNotification: (n) =>
        set((s) => ({
          notifications: [
            { ...n, id: `${Date.now()}-${Math.random()}`, time: Date.now() },
            ...s.notifications,
          ].slice(0, 30),
        })),
      clearNotification: (id) =>
        set((s) => ({
          notifications: s.notifications.filter((n) => n.id !== id),
        })),
      clearAllNotifications: () => set({ notifications: [] }),
    }),
    {
      name: "ios26-system",
      partialize: (s) => ({
        darkMode: s.darkMode,
        brightness: s.brightness,
        wallpaperId: s.wallpaperId,
        volume: s.volume,
        wifi: s.wifi,
        bluetooth: s.bluetooth,
        airplane: s.airplane,
        flashlight: s.flashlight,
      }),
    }
  )
);
