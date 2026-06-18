import { motion, AnimatePresence, useMotionValue, animate } from "motion/react";
import {
  Plane,
  Wifi,
  Bluetooth,
  Signal,
  Flashlight,
  Moon,
  Sun,
  Timer,
  Calculator,
  Camera,
  Airplay,
  Play,
  Pause,
  SkipForward,
} from "lucide-react";
import { useSystemStore } from "@/store/system";
import { useMusicStore, useCurrentTrack } from "@/store/music";
import { ChevronUp } from "lucide-react";

export default function ControlCenter() {
  const open = useSystemStore((s) => s.controlCenterOpen);
  const close = useSystemStore((s) => s.closeControlCenter);

  const y = useMotionValue(0);
  const handleEnd = () => {
    if (y.get() < -80) close();
    else animate(y, 0, { type: "spring", stiffness: 380, damping: 36 });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50"
        >
          {/* backdrop to dismiss */}
          <motion.div
            className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
            onClick={close}
          />
          <motion.div
            style={{ y }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.5, bottom: 0 }}
            onDragEnd={handleEnd}
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="absolute inset-x-0 top-0 px-3 pb-6 pt-12"
          >
            <div className="grid grid-cols-4 gap-2.5">
              <Connectivity />
              <NowPlaying />
              <BrightnessTile />
              <VolumeTile />
              <ShortcutGrid />
            </div>
            <div className="mt-2 flex justify-center">
              <ChevronUp size={22} className="text-white/60" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Tile({
  children,
  className = "",
  onDoubleClick,
}: {
  children: React.ReactNode;
  className?: string;
  onDoubleClick?: () => void;
}) {
  return (
    <div
      onDoubleClick={onDoubleClick}
      className={`glass-dark rounded-3xl ${className}`}
    >
      {children}
    </div>
  );
}

function Connectivity() {
  const sys = useSystemStore();
  const Btn = ({
    active,
    color,
    icon,
    label,
    onClick,
  }: {
    active: boolean;
    color: string;
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1"
      aria-label={label}
    >
      <span
        className="flex h-11 w-11 items-center justify-center rounded-full transition-colors"
        style={{ background: active ? color : "rgba(255,255,255,0.18)" }}
      >
        <span className={active ? "text-white" : "text-white/80"}>{icon}</span>
      </span>
    </button>
  );

  return (
    <Tile className="col-span-2 row-span-2 p-4">
      <div className="grid grid-cols-2 gap-3">
        <Btn active={sys.airplane} color="#ff9f0a" icon={<Plane size={18} />} label="飞行模式" onClick={() => sys.toggle("airplane")} />
        <Btn active={sys.cellular} color="#30d158" icon={<Signal size={18} />} label="蜂窝数据" onClick={() => sys.toggle("cellular")} />
        <Btn active={sys.wifi} color="#0a84ff" icon={<Wifi size={18} />} label="无线局域网" onClick={() => sys.toggle("wifi")} />
        <Btn active={sys.bluetooth} color="#0a84ff" icon={<Bluetooth size={18} />} label="蓝牙" onClick={() => sys.toggle("bluetooth")} />
      </div>
    </Tile>
  );
}

function NowPlaying() {
  const track = useCurrentTrack();
  const playing = useMusicStore((s) => s.playing);
  const toggle = useMusicStore((s) => s.toggle);
  const next = useMusicStore((s) => s.next);
  return (
    <Tile className="col-span-2 row-span-1 overflow-hidden p-3">
      <div
        className="absolute inset-0 -z-10 opacity-50 blur-xl"
        style={{ background: `linear-gradient(135deg, ${track.color}, ${track.color2})` }}
      />
      <div className="flex items-center gap-3">
        <div
          className="h-12 w-12 shrink-0 rounded-xl"
          style={{ background: `linear-gradient(135deg, ${track.color}, ${track.color2})` }}
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-white">{track.title}</div>
          <div className="truncate text-xs text-white/60">{track.artist}</div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={toggle} className="p-1 text-white">
            {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
          </button>
          <button onClick={next} className="p-1 text-white">
            <SkipForward size={18} fill="currentColor" />
          </button>
        </div>
      </div>
    </Tile>
  );
}

function VerticalSlider({
  icon,
  value,
  onChange,
  color = "#fff",
}: {
  icon: React.ReactNode;
  value: number;
  onChange: (v: number) => void;
  color?: string;
}) {
  return (
    <Tile className="relative col-span-2 row-span-2 overflow-hidden p-0">
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ height: `${value * 100}%`, background: `${color}44` }}
      />
      <div className="relative flex h-full flex-col items-center justify-end pb-5">
        <span className="mb-2 text-white">{icon}</span>
        <input
          type="range"
          min={0.05}
          max={1}
          step={0.01}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          style={{ writingMode: "vertical-lr", direction: "rtl" }}
        />
      </div>
    </Tile>
  );
}

function BrightnessTile() {
  const brightness = useSystemStore((s) => s.brightness);
  const set = useSystemStore((s) => s.set);
  return (
    <VerticalSlider
      icon={<Sun size={22} />}
      value={brightness}
      onChange={(v) => set("brightness", v)}
    />
  );
}

function VolumeTile() {
  const volume = useSystemStore((s) => s.volume);
  const set = useSystemStore((s) => s.set);
  return <VerticalSlider icon={<VolumeWave />} value={volume} onChange={(v) => set("volume", v)} />;
}

function VolumeWave() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-white">
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 010 7" />
      <path d="M18.5 5.5a9 9 0 010 13" />
    </svg>
  );
}

function ShortcutGrid() {
  const sys = useSystemStore();
  const openApp = sys.openApp;
  const Item = ({
    icon,
    color,
    label,
    active,
    onClick,
  }: {
    icon: React.ReactNode;
    color: string;
    label: string;
    active?: boolean;
    onClick: () => void;
  }) => (
    <Tile className="flex aspect-square flex-col items-center justify-center gap-1.5">
      <button onClick={onClick} className="flex flex-col items-center gap-1.5" aria-label={label}>
        <span
          className="flex h-11 w-11 items-center justify-center rounded-full"
          style={{ background: active ? color : "rgba(255,255,255,0.18)" }}
        >
          {icon}
        </span>
      </button>
    </Tile>
  );

  return (
    <>
      <Item
        icon={<Flashlight size={18} className={sys.flashlight ? "text-white" : "text-white/80"} />}
        color="#fff"
        label="手电筒"
        active={sys.flashlight}
        onClick={() => sys.toggle("flashlight")}
      />
      <Item
        icon={sys.darkMode ? <Moon size={18} /> : <Sun size={18} />}
        color="#5e5ce6"
        label="深色模式"
        active={sys.darkMode}
        onClick={() => sys.toggle("darkMode")}
      />
      <Item
        icon={<Timer size={18} />}
        color="#0a84ff"
        label="计时器"
        onClick={() => { openApp("clock"); sys.closeControlCenter(); }}
      />
      <Item
        icon={<Calculator size={18} />}
        color="#ff9f0a"
        label="计算器"
        onClick={() => { openApp("calculator"); sys.closeControlCenter(); }}
      />
      <Item
        icon={<Camera size={18} />}
        color="#8e8e93"
        label="相机"
        onClick={() => { openApp("camera"); sys.closeControlCenter(); }}
      />
      <Item icon={<Airplay size={18} />} color="#0a84ff" label="隔空播放" onClick={() => {}} />
      <Item
        icon={<Play size={16} fill="currentColor" />}
        color="#30d158"
        label="音乐"
        onClick={() => { openApp("music"); sys.closeControlCenter(); }}
      />
    </>
  );
}
