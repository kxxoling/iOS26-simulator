import { useState } from "react";
import { motion } from "motion/react";
import { Search, Star, Download, Check } from "lucide-react";

const APPS = [
  { id: "a1", name: "Procreate Dreams", dev: "Savage Interactive", cat: "图形和设计", rating: 4.8, color: "#5e5ce6", color2: "#bf5af2", icon: "🎨", price: "¥68" },
  { id: "a2", name: "Things 3", dev: "Cultured Code", cat: "效率", rating: 4.9, color: "#0a84ff", color2: "#40c8e0", icon: "✅", price: "¥68" },
  { id: "a3", name: "Darkroom", dev: "Bergen Co.", cat: "照片和视频", rating: 4.7, color: "#1c2c4d", color2: "#0a84ff", icon: "📷", price: "获取" },
  { id: "a4", name: "Forest", dev: "Seekrtech", cat: "健康健美", rating: 4.8, color: "#30d158", color2: "#66d4cf", icon: "🌳", price: "¥12" },
  { id: "a5", name: "Pixelmator", dev: "Pixelmator Team", cat: "摄影", rating: 4.9, color: "#ff9f0a", color2: "#ff453a", icon: "🖌️", price: "¥48" },
  { id: "a6", name: "Halide", dev: "Lux Optics", cat: "摄影", rating: 4.7, color: "#ff375f", color2: "#bf5af2", icon: "🔭", price: "获取" },
  { id: "a7", name: "Streaks", dev: "Crunchy Bagel", cat: "效率", rating: 4.8, color: "#ffd60a", color2: "#ff9f0a", icon: "🔥", price: "¥28" },
  { id: "a8", name: "MindNode", dev: "IdeasOnCanvas", cat: "效率", rating: 4.6, color: "#0a84ff", color2: "#5e5ce6", icon: "🧠", price: "获取" },
];

export default function AppStore() {
  const [installed, setInstalled] = useState<Record<string, "idle" | "loading" | "done">>({});
  const [query, setQuery] = useState("");

  const list = APPS.filter(
    (a) => a.name.toLowerCase().includes(query.toLowerCase()) || a.cat.includes(query)
  );

  const install = (id: string) => {
    setInstalled((s) => ({ ...s, [id]: "loading" }));
    setTimeout(() => setInstalled((s) => ({ ...s, [id]: "done" })), 1600);
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-black text-white">
      <div className="ios-scroll h-full overflow-y-auto px-4 pt-14 pb-24">
        <h1 className="text-3xl font-bold">今天</h1>
        <p className="text-xs text-white/50">{new Date().toLocaleDateString("zh-CN", { weekday: "long", month: "long", day: "numeric" })}</p>

        {/* Featured */}
        <div className="mt-4 overflow-hidden rounded-3xl p-5"
          style={{ background: "linear-gradient(135deg,#5e5ce6,#bf5af2)" }}>
          <div className="text-xs font-semibold uppercase tracking-wider text-white/70">编辑精选</div>
          <div className="mt-1 text-2xl font-bold">液态玻璃主题包</div>
          <div className="text-sm text-white/80">为你的 App 增添通透质感</div>
          <div className="mt-4 flex gap-2">
            {APPS.slice(0, 3).map((a) => (
              <div key={a.id} className="flex-1 overflow-hidden rounded-xl" style={{ background: a.color }}>
                <div className="flex h-16 items-center justify-center text-3xl">{a.icon}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
          <Search size={16} className="opacity-50" />
          <input
            value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="游戏、App、故事"
            className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
          />
        </div>

        {/* List */}
        <div className="mt-5 space-y-4">
          {list.map((a) => {
            const st = installed[a.id] ?? "idle";
            return (
              <div key={a.id} className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl"
                  style={{ background: `linear-gradient(135deg, ${a.color}, ${a.color2})` }}>
                  {a.icon}
                </div>
                <div className="flex-1">
                  <div className="text-[15px] font-semibold">{a.name}</div>
                  <div className="text-xs text-white/60">{a.cat}</div>
                  <div className="flex items-center gap-1 text-xs text-white/50">
                    <Star size={10} fill="currentColor" className="text-ios-yellow" />
                    {a.rating}
                  </div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={() => st === "idle" && install(a.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    st === "done"
                      ? "bg-white/15 text-ios-blue"
                      : st === "loading"
                      ? "bg-white/15 text-white"
                      : "bg-ios-blue text-white"
                  }`}
                >
                  {st === "done" ? (
                    <span className="flex items-center gap-1"><Check size={12} />打开</span>
                  ) : st === "loading" ? (
                    <span className="block h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  ) : (
                    <span className="flex items-center gap-1"><Download size={12} />{a.price}</span>
                  )}
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
