import { motion, AnimatePresence, useMotionValue, animate } from "motion/react";
import { X } from "lucide-react";
import { useSystemStore, type AppNotification } from "@/store/system";
import { getApp } from "@/data/apps";
import { useClock, formatTime12 } from "@/hooks/useClock";
import { formatRelative } from "@/lib/format";

export default function NotificationCenter() {
  const open = useSystemStore((s) => s.notificationCenterOpen);
  const close = useSystemStore((s) => s.closeNotificationCenter);
  const notifications = useSystemStore((s) => s.notifications);
  const clearAll = useSystemStore((s) => s.clearAllNotifications);
  const now = useClock();
  const { h, m } = formatTime12(now);

  const y = useMotionValue(0);
  const handleEnd = () => {
    if (y.get() > 80) close();
    else animate(y, 0, { type: "spring", stiffness: 380, damping: 36 });
  };

  // group by app
  const groups: Record<string, AppNotification[]> = {};
  notifications.forEach((n) => {
    (groups[n.appId] ||= []).push(n);
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50"
        >
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[3px]"
            onClick={close}
          />
          <motion.div
            style={{ y }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={handleEnd}
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="absolute inset-x-0 top-0 max-h-full overflow-y-auto ios-scroll px-3 pb-10 pt-4"
          >
            {/* Big clock */}
            <div className="flex flex-col items-center pt-4 pb-6 text-white text-shadow-ios">
              <div className="flex items-start font-bold leading-none" style={{ fontSize: 64, letterSpacing: "-0.03em" }}>
                <span>{h}</span>
                <span className="px-1">:</span>
                <span>{m}</span>
              </div>
            </div>

            <div className="flex items-center justify-between px-2 pb-2 text-white/70">
              <span className="text-sm font-medium">通知</span>
              {notifications.length > 0 && (
                <button onClick={clearAll} className="glass-dark flex items-center gap-1 rounded-full px-3 py-1 text-xs">
                  <X size={12} /> 清除全部
                </button>
              )}
            </div>

            <div className="space-y-3">
              {Object.entries(groups).map(([appId, list]) => {
                const app = getApp(appId);
                const Icon = app?.icon;
                return (
                  <div key={appId} className="glass-dark overflow-hidden rounded-3xl">
                    <div className="flex items-center gap-2 px-4 pt-3 text-white/70">
                      {Icon && (
                        <span className="flex h-5 w-5 items-center justify-center rounded">
                          <Icon size={13} />
                        </span>
                      )}
                      <span className="text-xs font-semibold uppercase tracking-wide">{app?.name ?? appId}</span>
                    </div>
                    <div className="divide-y divide-white/10">
                      {list.map((n) => (
                        <NotificationRow key={n.id} n={n} />
                      ))}
                    </div>
                  </div>
                );
              })}

              {notifications.length === 0 && (
                <div className="glass-dark rounded-3xl px-4 py-12 text-center text-sm text-white/50">
                  没有新通知
                </div>
              )}
            </div>

            {/* Widget */}
            <div className="glass-dark mt-3 rounded-3xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-white/60">深圳</div>
                  <div className="text-3xl font-light">26°</div>
                  <div className="text-xs text-white/70">晴朗 · 最高 29°</div>
                </div>
                <div className="text-5xl">☀️</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NotificationRow({ n }: { n: AppNotification }) {
  const clear = useSystemStore((s) => s.clearNotification);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="relative flex items-start gap-3 px-4 py-3 text-white"
    >
      <button
        onClick={() => clear(n.id)}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
      >
        <X size={14} />
      </button>
      <div className="flex-1">
        <div className="text-sm font-semibold">{n.title}</div>
        <div className="text-sm text-white/80">{n.body}</div>
      </div>
      <span className="text-xs text-white/50">{formatRelative(n.time)}</span>
    </motion.div>
  );
}
