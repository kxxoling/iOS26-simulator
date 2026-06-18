import { Wifi, BatteryFull, Signal } from "lucide-react";
import { useClock, formatTime12 } from "@/hooks/useClock";
import { useSystemStore } from "@/store/system";
import { cn } from "@/lib/utils";

interface StatusBarProps {
  tint?: "light" | "dark";
  showIsland?: boolean;
}

export default function StatusBar({
  tint = "light",
  showIsland = true,
}: StatusBarProps) {
  const now = useClock();
  const { h, m } = formatTime12(now);
  const wifi = useSystemStore((s) => s.wifi);
  const airplane = useSystemStore((s) => s.airplane);
  const cellular = useSystemStore((s) => s.cellular);

  const color = tint === "light" ? "text-white" : "text-black";

  return (
    <div
      className={cn(
        "relative z-30 flex h-12 items-center justify-between px-7 pt-1 text-sm font-semibold",
        color
      )}
      style={{ textShadow: tint === "light" ? "0 1px 3px rgba(0,0,0,0.3)" : "none" }}
    >
      {/* Left: time */}
      <div className="flex w-20 items-center">
        <span className="tracking-tight">
          {h}:{m}
        </span>
      </div>

      {/* Center: Dynamic Island */}
      {showIsland && (
        <div className="absolute left-1/2 top-2 -translate-x-1/2">
          <div className="h-[34px] w-[120px] rounded-full bg-black" />
        </div>
      )}

      {/* Right: indicators */}
      <div className="flex w-20 items-center justify-end gap-1.5">
        {airplane ? (
          <span className="text-[13px] leading-none">✈</span>
        ) : (
          <>
            {cellular && <Signal size={15} strokeWidth={2.5} />}
            {wifi && <Wifi size={15} strokeWidth={2.5} />}
          </>
        )}
        <BatteryFull size={22} strokeWidth={2} className="ml-0.5" />
      </div>
    </div>
  );
}
