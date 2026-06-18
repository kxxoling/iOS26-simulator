import { motion, useAnimation, type PanInfo } from "motion/react";
import { Camera, Flashlight, ChevronUp } from "lucide-react";
import Wallpaper from "@/device/Wallpaper";
import StatusBar from "@/device/StatusBar";
import HomeIndicator from "@/device/HomeIndicator";
import { useClock, formatTime12 } from "@/hooks/useClock";
import { useSystemStore } from "@/store/system";

const WD = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const MO = [
  "1月", "2月", "3月", "4月", "5月", "6月",
  "7月", "8月", "9月", "10月", "11月", "12月",
];

export default function LockScreen() {
  const now = useClock();
  const { h, m } = formatTime12(now);
  const unlock = useSystemStore((s) => s.unlock);
  const openApp = useSystemStore((s) => s.openApp);
  const toggleFlash = () => useSystemStore.getState().toggle("flashlight");
  const controls = useAnimation();

  const doUnlock = () => {
    controls.start({
      y: -900,
      opacity: 0,
      transition: { duration: 0.45, ease: [0.32, 0.72, 0, 1] },
    });
    window.setTimeout(() => {
      unlock();
      controls.set({ y: 0, opacity: 1 });
    }, 400);
  };

  const handlePan = (_e: unknown, info: PanInfo) => {
    // follow finger only when swiping up
    if (info.offset.y < 0) {
      controls.set({ y: info.offset.y * 0.7 });
    }
  };

  const handlePanEnd = (_e: unknown, info: PanInfo) => {
    if (info.offset.y < -90 || info.velocity.y < -450) {
      doUnlock();
    } else {
      controls.start({
        y: 0,
        transition: { type: "spring", stiffness: 400, damping: 38 },
      });
    }
  };

  const dateStr = `${MO[now.getMonth()]}${now.getDate()}日 ${WD[now.getDay()]}`;

  return (
    <motion.div
      animate={controls}
      onPan={handlePan}
      onPanEnd={handlePanEnd}
      className="absolute inset-0"
    >
      <Wallpaper dimmed />

      <div className="relative z-10 flex h-full flex-col">
        <StatusBar tint="light" />

        {/* Clock */}
        <div className="flex flex-col items-center pt-6">
          <div className="text-[17px] font-medium tracking-wide text-white/90 text-shadow-ios">
            {dateStr}
          </div>
          <div
            className="flex items-start font-bold leading-none text-white text-shadow-ios"
            style={{ fontSize: 96, letterSpacing: "-0.04em" }}
          >
            <span>{h}</span>
            <span className="px-1">:</span>
            <span>{m}</span>
          </div>
        </div>

        {/* Notifications */}
        <div className="ios-scroll mt-4 flex-1 space-y-2 px-4 pb-24">
          <LockWidget />
          <LockNotification />
        </div>

        {/* Bottom shortcuts */}
        <div className="relative z-20 flex items-center justify-between px-9 pb-12">
          <button
            onClick={toggleFlash}
            className="flex h-12 w-12 items-center justify-center rounded-full glass-dark active:scale-90 transition-transform"
          >
            <Flashlight size={20} className="text-white" />
          </button>
          <motion.button
            onClick={doUnlock}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="flex flex-col items-center gap-1 text-white/85"
          >
            <ChevronUp size={22} />
            <span className="text-xs">向上滑动以打开</span>
          </motion.button>
          <button
            onClick={() => {
              unlock();
              openApp("camera");
            }}
            className="flex h-12 w-12 items-center justify-center rounded-full glass-dark active:scale-90 transition-transform"
          >
            <Camera size={20} className="text-white" />
          </button>
        </div>

        <HomeIndicator tint="light" />
      </div>
    </motion.div>
  );
}

function LockWidget() {
  return (
    <div className="glass mx-1 flex items-center justify-between rounded-3xl px-5 py-4 text-white">
      <div>
        <div className="text-xs uppercase tracking-wider text-white/70">今日</div>
        <div className="text-2xl font-semibold">晴朗 · 26°</div>
        <div className="text-xs text-white/70">最高 29° · 最低 19°</div>
      </div>
      <div className="text-right text-5xl">☀️</div>
    </div>
  );
}

function LockNotification() {
  return (
    <div className="glass-dark mx-1 flex items-start gap-3 rounded-3xl px-4 py-3 text-white">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ios-blue">
        <span className="text-sm">💬</span>
      </div>
      <div className="flex-1">
        <div className="flex justify-between">
          <span className="text-sm font-semibold">信息</span>
          <span className="text-xs text-white/60">现在</span>
        </div>
        <div className="text-sm text-white/90">欢迎体验 iOS 26 液态玻璃 ✨</div>
      </div>
    </div>
  );
}
