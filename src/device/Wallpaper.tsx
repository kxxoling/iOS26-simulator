import { useSystemStore } from "@/store/system";

interface WallpaperProps {
  /** apply a dimming overlay (lock screen) */
  dimmed?: boolean;
}

const WALLPAPERS: Record<string, string> = {
  aurora:
    "radial-gradient(120% 90% at 15% 10%, #5e5ce6 0%, transparent 45%), radial-gradient(120% 100% at 85% 20%, #bf5af2 0%, transparent 50%), radial-gradient(140% 120% at 50% 100%, #0a84ff 0%, transparent 55%), linear-gradient(160deg, #1c2c4d 0%, #0a0a1a 100%)",
  sunset:
    "radial-gradient(120% 90% at 20% 15%, #ff9f0a 0%, transparent 45%), radial-gradient(120% 100% at 80% 30%, #ff375f 0%, transparent 50%), radial-gradient(140% 120% at 50% 100%, #bf5af2 0%, transparent 55%), linear-gradient(160deg, #2a0a2a 0%, #1a0a0a 100%)",
  ocean:
    "radial-gradient(120% 90% at 15% 15%, #40c8e0 0%, transparent 45%), radial-gradient(120% 100% at 85% 25%, #0a84ff 0%, transparent 50%), radial-gradient(140% 120% at 50% 100%, #1c2c4d 0%, transparent 55%), linear-gradient(160deg, #06243a 0%, #04081a 100%)",
  forest:
    "radial-gradient(120% 90% at 20% 15%, #66d4cf 0%, transparent 45%), radial-gradient(120% 100% at 80% 30%, #30d158 0%, transparent 50%), radial-gradient(140% 120% at 50% 100%, #0a84ff 0%, transparent 55%), linear-gradient(160deg, #063a2a 0%, #04180f 100%)",
};

export default function Wallpaper({ dimmed = false }: WallpaperProps) {
  const wallpaperId = useSystemStore((s) => s.wallpaperId);
  const background =
    WALLPAPERS[wallpaperId] ?? WALLPAPERS.aurora;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 transition-[background] duration-700"
        style={{ background }}
      />
      {/* floating light orbs for liquid feel */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-1/4 h-48 w-48 rounded-full bg-white/10 blur-3xl animate-pulse" style={{ animationDuration: "7s" }} />
        <div className="absolute right-0 top-2/3 h-56 w-56 rounded-full bg-white/10 blur-3xl animate-pulse" style={{ animationDuration: "9s" }} />
      </div>
      {dimmed && <div className="absolute inset-0 bg-black/30" />}
    </div>
  );
}

export const WALLPAPER_IDS = Object.keys(WALLPAPERS);
