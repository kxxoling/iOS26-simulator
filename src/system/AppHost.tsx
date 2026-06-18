import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { useSystemStore } from "@/store/system";
import { getApp } from "@/data/apps";
import { APP_REGISTRY } from "@/apps/registry";
import StatusBar from "@/device/StatusBar";

export default function AppHost() {
  const activeApp = useSystemStore((s) => s.activeApp);
  const goToHome = useSystemStore((s) => s.goToHome);

  const app = activeApp ? getApp(activeApp) : undefined;
  const AppComp = activeApp ? APP_REGISTRY[activeApp] : undefined;

  const handlePanEnd = (_e: unknown, info: PanInfo) => {
    if (info.offset.y < -70 || info.velocity.y < -350) {
      goToHome();
    }
  };

  const tint = app?.id === "settings" || app?.id === "notes" ? "dark" : "light";

  return (
    <AnimatePresence>
      {activeApp && AppComp && (
        <motion.div
          key={activeApp}
          initial={{ opacity: 0, scale: 0.65, y: 0 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.65, y: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 38 }}
          className="absolute inset-0 z-30 origin-bottom"
          style={{ touchAction: "none" }}
          onPanEnd={handlePanEnd}
        >
          <div className="relative flex h-full flex-col overflow-hidden bg-black">
            <AppComp />
            {/* Top status bar */}
            <div className="pointer-events-none absolute left-0 right-0 top-0 z-40">
              <StatusBar tint={tint} />
            </div>
            {/* Home indicator — always visible and tappable to go home */}
            <button
              onClick={goToHome}
              className="absolute bottom-0 left-1/2 z-50 flex h-8 w-[140px] -translate-x-1/2 items-center justify-center"
              aria-label="返回主屏幕"
            >
              <span
                className="h-[5px] w-[134px] rounded-full"
                style={{
                  background: tint === "light" ? "#fff" : "#000",
                  opacity: tint === "light" ? 0.9 : 0.35,
                }}
              />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
