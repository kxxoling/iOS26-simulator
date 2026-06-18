import { useEffect } from "react";
import { useSystemStore } from "@/store/system";
import DeviceShell from "@/device/DeviceShell";

export default function App() {
  const darkMode = useSystemStore((s) => s.darkMode);
  const brightness = useSystemStore((s) => s.brightness);
  const wallpaperId = useSystemStore((s) => s.wallpaperId);

  // apply dark mode class to root
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  return (
    <>
      <DeviceShell />
      {/* Brightness dimmer overlay over the whole screen */}
      <div
        className="pointer-events-none fixed inset-0 z-[100] bg-black transition-opacity duration-300"
        style={{ opacity: Math.max(0, (1 - brightness) * 0.85) }}
      />
      {/* keep stores reactive for wallpaper swap */}
      <div className="hidden">{wallpaperId}</div>
    </>
  );
}
