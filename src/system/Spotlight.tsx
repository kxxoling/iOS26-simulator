import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import { useSystemStore } from "@/store/system";
import { ALL_APPS, type AppDef } from "@/data/apps";

export default function Spotlight() {
  const open = useSystemStore((s) => s.spotlightOpen);
  const close = useSystemStore((s) => s.closeSpotlight);
  const openApp = useSystemStore((s) => s.openApp);
  const openSiri = useSystemStore((s) => s.openSiri);
  const [q, setQ] = useState("");

  const results: AppDef[] = ALL_APPS.filter((a) =>
    a.name.toLowerCase().includes(q.toLowerCase()) || a.id.includes(q.toLowerCase())
  ).slice(0, 6);

  const suggestions = ["天气", "音乐", "相机", "计算器"];

  const launch = (app: AppDef) => {
    if (app.id === "siri") {
      openSiri();
    } else {
      openApp(app.id);
    }
    close();
    setQ("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-[55]"
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" onClick={close} />
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="absolute inset-x-0 top-16 px-5"
          >
            <div className="glass-thick flex items-center gap-3 rounded-3xl px-5 py-3.5">
              <Search size={20} className="text-white/80" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="App、文稿等"
                className="w-full bg-transparent text-lg text-white outline-none placeholder:text-white/50"
              />
              {q && (
                <button onClick={() => setQ("")} className="text-white/60">
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Results */}
            {q && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-dark mt-3 rounded-3xl p-3"
              >
                <div className="px-2 pb-1 text-xs text-white/50">应用程序</div>
                {results.map((a) => {
                  const Icon = a.icon;
                  return (
                    <button
                      key={a.id}
                      onClick={() => launch(a)}
                      className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left active:bg-white/10"
                    >
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-[22%] bg-gradient-to-b ${a.gradient}`}
                      >
                        <Icon size={18} className="text-white" />
                      </span>
                      <span className="text-white">{a.name}</span>
                    </button>
                  );
                })}
                {results.length === 0 && (
                  <div className="px-2 py-6 text-center text-sm text-white/50">未找到结果</div>
                )}
              </motion.div>
            )}

            {/* Suggestions when empty */}
            {!q && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-dark mt-3 rounded-3xl p-4"
              >
                <div className="mb-2 text-xs text-white/50">Siri 建议</div>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => {
                    const app = ALL_APPS.find((a) => a.name === s);
                    if (!app) return null;
                    const Icon = app.icon;
                    return (
                      <button
                        key={s}
                        onClick={() => launch(app)}
                        className="glass flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-white"
                      >
                        <Icon size={14} />
                        {s}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
