import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "motion/react";
import { X } from "lucide-react";
import { useSystemStore } from "@/store/system";
import { useMusicStore } from "@/store/music";
import { formatTime12 } from "@/hooks/useClock";

interface Turn { role: "user" | "siri"; text: string; }

export default function Siri() {
  const open = useSystemStore((s) => s.siriOpen);
  const close = useSystemStore((s) => s.closeSiri);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);

  // wake greeting once
  const greeted = useRef(false);
  useEffect(() => {
    if (open && !greeted.current) {
      greeted.current = true;
      setTimeout(() => {
        respond("我在听，有什么可以帮你？", true);
      }, 600);
    }
    if (!open) greeted.current = false;
  }, [open]);

  const respond = (text: string, speak = true) => {
    setTurns((t) => [...t, { role: "siri", text }]);
    if (speak && "speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 1;
      u.pitch = 1.05;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    }
  };

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setTurns((t) => [...t, { role: "user", text }]);
    setInput("");
    setListening(false);
    setTimeout(() => respond(answer(text)), 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onPanEnd={(_e, info: PanInfo) => {
            if (info.offset.y > 60 || info.velocity.y > 400) close();
          }}
          className="absolute inset-0 z-[60] flex flex-col items-center justify-end"
        >
          {/* dark glass backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/55 backdrop-blur-2xl"
            onClick={close}
          />

          {/* Close button top-left */}
          <button
            onClick={close}
            className="absolute left-4 top-12 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white"
            aria-label="关闭 Siri"
          >
            <X size={20} />
          </button>

          {/* "下拉关闭" hint top-right */}
          <div className="absolute right-4 top-14 z-30 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/70">
            下滑关闭
          </div>

          {/* Siri orb */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="relative z-10 mt-24"
          >
            <SiriOrb active={listening || turns.length > 0} />
          </motion.div>

          {/* Conversation */}
          <div className="ios-scroll relative z-10 mt-6 max-h-[40%] w-full flex-1 overflow-y-auto px-6">
            <AnimatePresence>
              {turns.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mb-2 flex ${t.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-3xl px-4 py-2.5 text-[15px] ${
                      t.role === "user"
                        ? "bg-white/20 text-white"
                        : "glass-thick text-white"
                    }`}
                  >
                    {t.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Input */}
          <div className="relative z-10 mb-24 w-full px-6">
            <div className="glass-thick flex items-center gap-2 rounded-full px-5 py-3">
              <span className="text-white/60">✨</span>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && ask(input)}
                placeholder="问点什麽…"
                className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-white/50"
                autoFocus
              />
              <button
                onClick={() => ask(input)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white"
              >
                ↑
              </button>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {["现在几点？", "播放音乐", "讲个笑话", "打开设置"].map((s) => (
                <button
                  key={s}
                  onClick={() => ask(s)}
                  className="glass rounded-full px-3 py-1.5 text-xs text-white/90"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Swipe-down-to-close handle at bottom */}
          <button
            onClick={close}
            className="relative z-30 mb-4 flex h-8 w-[140px] items-center justify-center"
            aria-label="下滑关闭 Siri"
          >
            <span className="h-[5px] w-[134px] rounded-full bg-white/80" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function answer(q: string): string {
  const s = q.toLowerCase();
  if (/几点|时间|现在/.test(s)) {
    const { h, m } = formatTime12(new Date());
    return `现在是 ${h}:${m}。`;
  }
  if (/播放|音乐|听歌|放歌/.test(s)) {
    const m = useMusicStore.getState();
    m.selectTrack(Math.floor(Math.random() * m.playlist.length));
    const t = m.playlist[m.currentIndex];
    return `好的，正在为你播放《${t.title}》。`;
  }
  if (/暂停|停止/.test(s)) {
    useMusicStore.getState().pause();
    return "已暂停播放。";
  }
  if (/天气/.test(s)) {
    return "深圳今天晴朗，气温 26 度，最高 29 度，最低 19 度，适合外出。";
  }
  if (/设置|setting/.test(s)) {
    useSystemStore.getState().openApp("settings");
    useSystemStore.getState().closeSiri();
    return "已为你打开设置。";
  }
  if (/相机|拍照|照张/.test(s)) {
    useSystemStore.getState().openApp("camera");
    useSystemStore.getState().closeSiri();
    return "已为你打开相机。";
  }
  if (/笑话|讲个/.test(s)) {
    return "为什么程序员喜欢深色模式？因为光会吸引 bug。😄";
  }
  if (/你好|hi|hello|嘿/.test(s)) {
    return "你好！我是 Siri，随时为你服务。";
  }
  if (/你是谁|你叫/.test(s)) {
    return "我是 Siri，你的智能助手，住在 iOS 26 的液态玻璃里。";
  }
  if (/谢谢|thanks/.test(s)) {
    return "不客气，随时找我！";
  }
  if (/打开/.test(s)) {
    return "你可以在主屏幕上点击对应的 App 来打开它。";
  }
  return "这是一个很有意思的问题。在 iOS 26 液态玻璃里，我还在学习中，试试问我时间、天气，或让我播放音乐吧。";
}

function SiriOrb({ active }: { active: boolean }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 360), 40);
    return () => clearInterval(id);
  }, []);
  const hue = (phase % 360) as number;

  return (
    <div className="relative h-40 w-40">
      {/* glow */}
      <div
        className="absolute inset-0 rounded-full blur-2xl transition-all"
        style={{ background: `conic-gradient(from ${hue}deg,#5e5ce6,#bf5af2,#ff375f,#ff9f0a,#30d158,#0a84ff,#5e5ce6)`, opacity: active ? 0.9 : 0.6 }}
      />
      {/* core */}
      <motion.div
        animate={{ scale: active ? [1, 1.08, 1] : 1 }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-4 rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 30%, #ffffffcc, #bf5af2 30%, #5e5ce6 60%, #0a0a1a 110%)`,
          boxShadow: "inset 0 4px 20px rgba(255,255,255,0.5), 0 8px 40px rgba(94,92,230,0.6)",
        }}
      />
      {/* waveform */}
      {active && (
        <div className="absolute inset-0 flex items-center justify-center gap-1">
          {Array.from({ length: 9 }).map((_, i) => (
            <motion.span
              key={i}
              className="w-1 rounded-full bg-white/80"
              animate={{ height: [8, 26 + (i % 3) * 8, 8] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.06, ease: "easeInOut" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
