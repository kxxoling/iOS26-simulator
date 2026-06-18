import type { ComponentType } from "react";
import Music from "@/apps/music/Music";
import Camera from "@/apps/camera/Camera";
import Settings from "@/apps/settings/Settings";
import Weather from "@/apps/weather/Weather";
import Clock from "@/apps/clock/Clock";
import Calculator from "@/apps/calculator/Calculator";
import Notes from "@/apps/notes/Notes";
import Photos from "@/apps/photos/Photos";
import AppStore from "@/apps/appstore/AppStore";
import Phone from "@/apps/phone/Phone";
import Safari from "@/apps/safari/Safari";
import Messages from "@/apps/messages/Messages";
import Calendar from "@/apps/calendar/Calendar";
import Maps from "@/apps/maps/Maps";
import Wallet from "@/apps/wallet/Wallet";
import FaceTime from "@/apps/facetime/FaceTime";

export const APP_REGISTRY: Record<string, ComponentType> = {
  music: Music,
  camera: Camera,
  settings: Settings,
  weather: Weather,
  clock: Clock,
  calculator: Calculator,
  notes: Notes,
  photos: Photos,
  appstore: AppStore,
  phone: Phone,
  safari: Safari,
  messages: Messages,
  calendar: Calendar,
  maps: Maps,
  wallet: Wallet,
  facetime: FaceTime,
};
