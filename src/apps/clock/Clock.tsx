import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Flag, Plus, Globe, Bell, Timer, StopCircle } from "lucide-react";
import { useClock, formatTime12 } from "@/hooks/useClock";

type Tab = "world" | "alarm" | "stopwatch" | "timer";

export default function Clock() {
  const [tab, setTab] = useState<Tab>("stopwatch");

  return (
    <div className="relative h-full w-full bg-black text-white">
      <div className="ios-scroll h-full overflow-y-auto pt-14 pb-24">
        {tab === "world" && <World />}
        {tab === "alarm" && <Alarm />}
        {tab === "stopwatch" && <Stopwatch />}
        {tab === "timer" && <TimerView />}
      </div>

      {/* Tab bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 glass-dark border-t border-white/10">
        <div className="flex items-center justify-around py-2 pb-6">
          <TabBtn icon={<Globe size={22} />} label="世界时钟" active={tab === "world"} onClick={() => setTab("world")} />
          <TabBtn icon={<Bell size={22} />} label="闹钟" active={tab === "alarm"} onClick={() => setTab("alarm")} />
          <TabBtn icon={<StopCircle size={22} />} label="秒表" active={tab === "stopwatch"} onClick={() => setTab("stopwatch")} />
          <TabBtn icon={<Timer size={22} />} label="计时器" active={tab === "timer"} onClick={() => setTab("timer")} />
        </div>
      </div>
    </div>
  );
}

function TabBtn({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-0.5 ${active ? "text-ios-orange" : "text-white/40"}`}>
      {icon}
      <span className="text-[10px]">{label}</span>
    </button>
  );
}

function World() {
  const now = useClock();
  const cities = [
    { c: "深圳", off: 0 },
    { c: "东京", off: 1 },
    { c: "伦敦", off: -7 },
    { c: "纽约", off: -12 },
    { c: "旧金山", off: -15 },
  ];
  return (
    <div className="px-5">
      <h1 className="text-3xl font-bold">世界时钟</h1>
      <div className="mt-4 divide-y divide-white/10">
        {cities.map((ci) => {
          const d = new Date(now.getTime() + ci.off * 3600000);
          const { h, m } = formatTime12(d);
          return (
            <div key={ci.c} className="flex items-center justify-between py-3">
              <div>
                <div className="text-xs text-white/50">{ci.off >= 0 ? "+" : ""}{ci.off}小时 · 今天</div>
                <div className="text-2xl font-light">{ci.c}</div>
              </div>
              <div className="text-5xl font-thin tracking-tight">
                {h}:{m}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Alarm() {
  const [alarms, setAlarms] = useState([
    { id: 1, time: "07:00", label: "起床", on: true },
    { id: 2, time: "08:30", label: "工作日", on: false },
    { id: 3, time: "22:30", label: "睡觉", on: true },
  ]);
  return (
    <div className="px-5">
      <h1 className="text-3xl font-bold">闹钟</h1>
      <div className="mt-4 divide-y divide-white/10">
        {alarms.map((a) => (
          <div key={a.id} className="flex items-center justify-between py-3">
            <div className={a.on ? "" : "opacity-30"}>
              <div className="text-5xl font-thin tracking-tight">{a.time}</div>
              <div className="text-sm text-white/60">{a.label}</div>
            </div>
            <button
              onClick={() => setAlarms((p) => p.map((x) => x.id === a.id ? { ...x, on: !x.on } : x))}
              className={`relative h-8 w-12 rounded-full transition-colors ${a.on ? "bg-ios-green" : "bg-white/20"}`}
            >
              <span className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${a.on ? "left-[22px]" : "left-1"}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function fmtMs(ms: number): string {
  const total = Math.floor(ms / 10);
  const cs = total % 100;
  const s = Math.floor(total / 100) % 60;
  const m = Math.floor(total / 6000);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}.${cs.toString().padStart(2, "0")}`;
}

function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now() - elapsed;
    const tick = () => {
      setElapsed(performance.now() - startRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  const reset = () => { setElapsed(0); setLaps([]); setRunning(false); };
  const lap = () => setLaps((p) => [elapsed, ...p]);

  return (
    <div className="flex h-full flex-col items-center px-5">
      <h1 className="text-3xl font-bold">秒表</h1>
      <div className="my-10 flex h-56 w-56 items-center justify-center rounded-full border border-white/10"
        style={{ background: "radial-gradient(circle,#1c1c1e,#000)" }}>
        <span className="font-thin tabular-nums tracking-tight" style={{ fontSize: 56 }}>{fmtMs(elapsed)}</span>
      </div>
      <div className="flex w-full justify-between px-6">
        <button onClick={running ? lap : reset}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
          {running ? <Flag size={24} /> : <RotateCcw size={24} />}
        </button>
        <button onClick={() => setRunning((r) => !r)}
          className={`flex h-20 w-20 items-center justify-center rounded-full ${running ? "bg-ios-red/30" : "bg-ios-green/30"}`}>
          {running ? <Pause size={26} fill="currentColor" /> : <Play size={26} fill="currentColor" className="ml-1" />}
        </button>
      </div>
      <div className="ios-scroll mt-4 w-full flex-1 divide-y divide-white/10">
        {laps.map((l, i) => (
          <div key={i} className="flex justify-between py-2.5 text-sm tabular-nums">
            <span className="text-white/50">计圈 {laps.length - i}</span>
            <span>{fmtMs(l)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimerView() {
  const [remain, setRemain] = useState(60);
  const [running, setRunning] = useState(false);
  const [chosen, setChosen] = useState(60);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = window.setInterval(() => {
      setRemain((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running]);

  const mm = Math.floor(remain / 60).toString().padStart(2, "0");
  const ss = (remain % 60).toString().padStart(2, "0");
  const pct = chosen > 0 ? remain / chosen : 0;

  const presets = [60, 300, 600, 1500];

  return (
    <div className="flex h-full flex-col items-center px-5">
      <h1 className="text-3xl font-bold">计时器</h1>
      <div className="relative my-10 flex h-56 w-56 items-center justify-center">
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
          <circle cx="50" cy="50" r="46" fill="none" stroke="#ff9f0a" strokeWidth="3" strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 46} strokeDashoffset={2 * Math.PI * 46 * (1 - pct)} />
        </svg>
        <span className="font-thin tabular-nums tracking-tight" style={{ fontSize: 52 }}>{mm}:{ss}</span>
      </div>
      <div className="flex gap-2">
        {presets.map((p) => (
          <button key={p} onClick={() => { setChosen(p); setRemain(p); setRunning(false); }}
            className={`rounded-full px-3 py-1 text-xs ${chosen === p ? "bg-ios-orange text-black" : "bg-white/10"}`}>
            {p < 60 ? `${p}秒` : `${p / 60}分`}
          </button>
        ))}
      </div>
      <div className="mt-6 flex w-full justify-between px-6">
        <button onClick={() => { setRemain(chosen); setRunning(false); }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
          <RotateCcw size={24} />
        </button>
        <button onClick={() => remain > 0 && setRunning((r) => !r)}
          className={`flex h-20 w-20 items-center justify-center rounded-full ${running ? "bg-ios-red/30" : "bg-ios-green/30"}`}>
          {running ? <Pause size={26} fill="currentColor" /> : <Play size={26} fill="currentColor" className="ml-1" />}
        </button>
      </div>
    </div>
  );
}

void Plus;
