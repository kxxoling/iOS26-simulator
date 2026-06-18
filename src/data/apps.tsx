import type { ComponentType } from "react";
import {
  Phone,
  Music,
  Camera,
  Settings,
  Clock,
  Calculator,
  StickyNote,
  Image,
  ShoppingBag,
  MessagesSquare,
  Map,
  Calendar,
  Wallet,
  Sun,
  Sparkles,
  Compass,
  CloudSun,
} from "lucide-react";

export interface AppDef {
  id: string;
  name: string;
  /** tailwind gradient classes for the icon background */
  gradient: string;
  /** solid accent color for badge/glow */
  accent: string;
  /** the icon component */
  icon: ComponentType<{ className?: string; size?: number | string }>;
  /** dock priority */
  dock?: boolean;
  /** hide from grid (system apps) */
  hidden?: boolean;
}

export const APPS: AppDef[] = [
  {
    id: "facetime",
    name: "FaceTime",
    gradient: "from-ios-green to-ios-mint",
    accent: "#30d158",
    icon: Phone,
  },
  {
    id: "calendar",
    name: "日历",
    gradient: "from-white to-neutral-200",
    accent: "#ff375f",
    icon: Calendar,
  },
  {
    id: "photos",
    name: "照片",
    gradient: "from-pink-400 via-ios-yellow to-ios-blue",
    accent: "#ff375f",
    icon: Image,
  },
  {
    id: "camera",
    name: "相机",
    gradient: "from-neutral-700 to-neutral-900",
    accent: "#8e8e93",
    icon: Camera,
  },
  {
    id: "weather",
    name: "天气",
    gradient: "from-sky-400 to-ios-dark-blue",
    accent: "#0a84ff",
    icon: CloudSun,
  },
  {
    id: "clock",
    name: "时钟",
    gradient: "from-neutral-900 to-neutral-700",
    accent: "#ff9f0a",
    icon: Clock,
  },
  {
    id: "notes",
    name: "备忘录",
    gradient: "from-yellow-100 to-yellow-300",
    accent: "#ffd60a",
    icon: StickyNote,
  },
  {
    id: "calculator",
    name: "计算器",
    gradient: "from-neutral-800 to-neutral-900",
    accent: "#ff9f0a",
    icon: Calculator,
  },
  {
    id: "settings",
    name: "设置",
    gradient: "from-neutral-400 to-neutral-600",
    accent: "#8e8e93",
    icon: Settings,
  },
  {
    id: "appstore",
    name: "App Store",
    gradient: "from-sky-400 to-ios-blue",
    accent: "#0a84ff",
    icon: ShoppingBag,
  },
  {
    id: "maps",
    name: "地图",
    gradient: "from-ios-green to-ios-mint",
    accent: "#30d158",
    icon: Map,
  },
  {
    id: "wallet",
    name: "钱包",
    gradient: "from-neutral-900 to-neutral-700",
    accent: "#ff453a",
    icon: Wallet,
  },
  {
    id: "siri",
    name: "Siri",
    gradient: "from-neutral-900 to-neutral-800",
    accent: "#8e8e93",
    icon: Sparkles,
  },
  // Dock
  {
    id: "phone",
    name: "电话",
    gradient: "from-ios-green to-ios-mint",
    accent: "#30d158",
    icon: Phone,
    dock: true,
  },
  {
    id: "safari",
    name: "Safari",
    gradient: "from-sky-300 to-ios-blue",
    accent: "#0a84ff",
    icon: Compass,
    dock: true,
  },
  {
    id: "messages",
    name: "信息",
    gradient: "from-ios-green to-emerald-500",
    accent: "#30d158",
    icon: MessagesSquare,
    dock: true,
  },
  {
    id: "music",
    name: "音乐",
    gradient: "from-rose-400 to-ios-pink",
    accent: "#ff375f",
    icon: Music,
    dock: true,
  },
];

// Unused export kept for potential future use
export const _SunIcon = Sun;

export const DOCK_APPS = APPS.filter((a) => a.dock);
export const GRID_APPS = APPS.filter((a) => !a.dock && !a.hidden);
export const ALL_APPS = APPS;

export function getApp(id: string): AppDef | undefined {
  return APPS.find((a) => a.id === id);
}
