import { useState } from "react";
import { motion } from "motion/react";
import { Search, Dot } from "lucide-react";
import Wallpaper from "@/device/Wallpaper";
import StatusBar from "@/device/StatusBar";
import HomeIndicator from "@/device/HomeIndicator";
import AppIcon from "@/components/AppIcon";
import { GRID_APPS, DOCK_APPS, type AppDef } from "@/data/apps";
import { useSystemStore } from "@/store/system";

const PAGE_SIZE = 24; // 4 x 6

export default function HomeScreen() {
  const openApp = useSystemStore((s) => s.openApp);
  const openSpotlight = useSystemStore((s) => s.openSpotlight);
  const editing = useSystemStore((s) => s.editingHome);
  const setEditing = (v: boolean) =>
    useSystemStore.setState({ editingHome: v });
  const [page, setPage] = useState(0);

  const pages: AppDef[][] = [];
  for (let i = 0; i < GRID_APPS.length; i += PAGE_SIZE) {
    pages.push(GRID_APPS.slice(i, i + PAGE_SIZE));
  }
  if (pages.length === 0) pages.push([]);

  const handleOpen = (app: AppDef) => {
    if (editing) return;
    if (app.id === "siri") {
      useSystemStore.getState().openSiri();
      return;
    }
    openApp(app.id);
  };

  return (
    <div className="absolute inset-0">
      <Wallpaper />

      <div className="relative z-10 flex h-full flex-col">
        <StatusBar tint="light" />

        {/* App grid */}
        <div className="ios-scroll flex-1 overflow-hidden px-5 pt-4">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="grid grid-cols-4 gap-y-5 gap-x-2"
          >
            {pages[page].map((app) => (
              <div
                key={app.id}
                className="flex justify-center"
                onContextMenu={(e) => {
                  e.preventDefault();
                  setEditing(true);
                }}
              >
                <AppIcon app={app} onOpen={handleOpen} />
              </div>
            ))}
          </motion.div>

          {/* Search bar trigger */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={openSpotlight}
              className="glass flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-white/90"
            >
              <Search size={13} />
              <span>搜索</span>
            </button>
          </div>
        </div>

        {/* Page dots */}
        <div className="flex items-center justify-center gap-1.5 pb-2">
          {pages.map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className="p-1"
              aria-label={`第 ${i + 1} 页`}
            >
              <Dot
                size={10}
                className={i === page ? "text-white" : "text-white/40"}
                fill={i === page ? "currentColor" : "none"}
              />
            </button>
          ))}
        </div>

        {/* Dock */}
        <div className="px-3 pb-6">
          <div className="glass mx-auto flex items-center justify-around gap-2 rounded-[34px] px-4 py-3.5">
            {DOCK_APPS.map((app) => (
              <AppIcon
                key={app.id}
                app={app}
                onOpen={handleOpen}
                size={58}
                showLabel={false}
              />
            ))}
          </div>
        </div>

        <HomeIndicator tint="light" onHold={() => setEditing(!editing)} />
      </div>

      {/* Edit mode banner */}
      {editing && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-24 left-1/2 z-50 -translate-x-1/2"
        >
          <button
            onClick={() => setEditing(false)}
            className="glass-thick rounded-full px-6 py-2 text-sm font-medium text-white shadow-xl"
          >
            完成
          </button>
        </motion.div>
      )}
    </div>
  );
}
