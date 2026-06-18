import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronRight,
  ChevronLeft,
  Plane,
  Wifi,
  Bluetooth,
  Moon,
  Sun,
  Bell,
  Battery,
  Image as ImageIcon,
  Volume2,
  Search as SearchIcon,
  Settings as Cog,
  CircleCheck,
} from "lucide-react";
import { useSystemStore } from "@/store/system";
import { WALLPAPER_IDS } from "@/device/Wallpaper";
import Toggle from "@/components/Toggle";

type Route = { id: string; title: string };

export default function Settings() {
  const sys = useSystemStore();
  const [stack, setStack] = useState<Route[]>([]);

  const push = (r: Route) => setStack((s) => [...s, r]);
  const pop = () => setStack((s) => s.slice(0, -1));

  const dark = sys.darkMode;

  return (
    <div className={`relative h-full w-full ${dark ? "frost-dark text-white" : "frost-light text-black"}`}>
      <div className="relative z-10 mx-auto h-full max-w-md px-4 pt-14">
        <AnimatePresence mode="popLayout">
          {stack.length === 0 ? (
            <motion.div
              key="root"
              initial={{ x: 0 }}
              className="ios-scroll h-full overflow-y-auto pb-20"
            >
              <h1 className="px-2 pb-3 text-3xl font-bold">设置</h1>
              <SearchBar dark={dark} />

              <ProfileCard dark={dark} />

              <Group dark={dark}>
                <ToggleRow
                  icon={<Plane size={17} />}
                  color="#ff9f0a"
                  label="飞行模式"
                  checked={sys.airplane}
                  onChange={() => sys.toggle("airplane")}
                  dark={dark}
                />
                <ToggleRow
                  icon={<Wifi size={17} />}
                  color="#0a84ff"
                  label="无线局域网"
                  checked={sys.wifi}
                  onChange={() => sys.toggle("wifi")}
                  dark={dark}
                  chevron
                />
                <ToggleRow
                  icon={<Bluetooth size={17} />}
                  color="#0a84ff"
                  label="蓝牙"
                  checked={sys.bluetooth}
                  onChange={() => sys.toggle("bluetooth")}
                  dark={dark}
                  chevron
                />
              </Group>

              <Group dark={dark}>
                <ToggleRow
                  icon={dark ? <Moon size={17} /> : <Sun size={17} />}
                  color="#5e5ce6"
                  label="深色模式"
                  checked={dark}
                  onChange={() => sys.toggle("darkMode")}
                  dark={dark}
                />
                <SliderRow
                  icon={<Sun size={17} />}
                  color="#ff9f0a"
                  label="亮度"
                  value={sys.brightness}
                  onChange={(v) => sys.set("brightness", v)}
                  dark={dark}
                />
                <SliderRow
                  icon={<Volume2 size={17} />}
                  color="#ff375f"
                  label="音量"
                  value={sys.volume}
                  onChange={(v) => sys.set("volume", v)}
                  dark={dark}
                />
              </Group>

              <Group dark={dark}>
                <NavRow icon={<ImageIcon size={17} />} color="#5e5ce6" label="墙纸" onClick={() => push({ id: "wallpaper", title: "墙纸" })} dark={dark} />
                <NavRow icon={<Bell size={17} />} color="#ff375f" label="通知" onClick={() => push({ id: "notifications", title: "通知" })} dark={dark} />
                <NavRow icon={<Battery size={17} />} color="#30d158" label="电池" onClick={() => push({ id: "battery", title: "电池" })} dark={dark} />
                <NavRow icon={<Cog size={17} />} color="#8e8e93" label="通用" onClick={() => push({ id: "general", title: "通用" })} dark={dark} />
              </Group>

              <p className="px-4 pb-6 pt-4 text-center text-[11px] opacity-50">
                iOS 26 · Liquid Glass 模拟
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={stack[stack.length - 1].id}
              initial={{ x: 320 }}
              animate={{ x: 0 }}
              exit={{ x: 320 }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              className="ios-scroll h-full overflow-y-auto pb-20"
            >
              <SubPage
                route={stack[stack.length - 1]}
                onBack={pop}
                dark={dark}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SubPage({
  route,
  onBack,
  dark,
}: {
  route: Route;
  onBack: () => void;
  dark: boolean;
}) {
  const sys = useSystemStore();
  return (
    <div>
      <NavBar title={route.title} onBack={onBack} dark={dark} />
      {route.id === "wallpaper" && (
        <div className="grid grid-cols-2 gap-3 px-1 py-2">
          {WALLPAPER_IDS.map((id) => (
            <button
              key={id}
              onClick={() => sys.set("wallpaperId", id)}
              className="relative aspect-[9/16] overflow-hidden rounded-2xl"
            >
              <WallpaperPreview id={id} />
              {sys.wallpaperId === id && (
                <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ios-blue text-white">
                  <CircleCheck size={16} />
                </div>
              )}
              <span className="absolute bottom-1 left-2 text-xs text-white drop-shadow">
                {id}
              </span>
            </button>
          ))}
        </div>
      )}
      {route.id === "battery" && (
        <Group dark={dark}>
          <InfoRow label="电量" value="87%" dark={dark} />
          <InfoRow label="使用时间" value="6 小时 12 分钟" dark={dark} />
          <InfoRow label="待机时间" value="18 小时" dark={dark} />
        </Group>
      )}
      {route.id === "general" && (
        <Group dark={dark}>
          <InfoRow label="关于本机" value="iOS 26.0" dark={dark} />
          <InfoRow label="软件更新" value="已是最新" dark={dark} />
          <InfoRow label="储存空间" value="剩余 128 GB" dark={dark} />
          <ToggleRow
            icon={<Moon size={17} />}
            color="#5e5ce6"
            label="减弱动效"
            checked={sys.reducedMotion}
            onChange={() => sys.toggle("reducedMotion")}
            dark={dark}
          />
        </Group>
      )}
      {route.id === "notifications" && (
        <Group dark={dark}>
          <InfoRow label="允许通知" value="开启" dark={dark} />
          <InfoRow label="锁定屏幕" value="显示" dark={dark} />
          <InfoRow label="横幅" value="开启" dark={dark} />
        </Group>
      )}
    </div>
  );
}

function WallpaperPreview({ id }: { id: string }) {
  const map: Record<string, string> = {
    aurora:
      "linear-gradient(160deg,#5e5ce6,#bf5af2 50%,#0a84ff)",
    sunset:
      "linear-gradient(160deg,#ff9f0a,#ff375f 50%,#bf5af2)",
    ocean:
      "linear-gradient(160deg,#40c8e0,#0a84ff 50%,#1c2c4d)",
    forest:
      "linear-gradient(160deg,#66d4cf,#30d158 50%,#0a84ff)",
  };
  return <div className="h-full w-full" style={{ background: map[id] }} />;
}

function NavBar({
  title,
  onBack,
  dark,
}: {
  title: string;
  onBack: () => void;
  dark: boolean;
}) {
  return (
    <div className="flex items-center px-1 pb-3 pt-1">
      <button
        onClick={onBack}
        className="flex items-center text-ios-blue"
      >
        <ChevronLeft size={22} />
        <span className="text-[15px]">设置</span>
      </button>
      <span className="flex-1 text-center text-[17px] font-semibold">{title}</span>
      <span className="w-16" />
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-px ${dark ? "bg-white/10" : "bg-black/10"}`} />
    </div>
  );
}

function SearchBar({ dark }: { dark: boolean }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-xl px-3 py-2 ${
        dark ? "bg-white/10" : "bg-black/5"
      }`}
    >
      <SearchIcon size={16} className="opacity-50" />
      <input
        placeholder="搜索"
        className={`w-full bg-transparent text-sm outline-none placeholder:opacity-50 ${
          dark ? "text-white" : "text-black"
        }`}
      />
    </div>
  );
}

function ProfileCard({ dark }: { dark: boolean }) {
  return (
    <div
      className={`mb-5 mt-4 flex items-center gap-3 rounded-2xl px-4 py-3 ${
        dark ? "bg-white/10" : "bg-white"
      }`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-ios-blue to-ios-purple text-2xl text-white">
        🧑
      </div>
      <div className="flex-1">
        <div className="text-lg font-semibold">Windrunner</div>
        <div className={`text-xs ${dark ? "text-white/60" : "text-black/50"}`}>
          Apple ID · iCloud · 媒体与购买项目
        </div>
      </div>
      <ChevronRight size={18} className="opacity-30" />
    </div>
  );
}

export function Group({ children, dark }: { children: ReactNode; dark: boolean }) {
  return (
    <div
      className={`mb-6 overflow-hidden rounded-2xl ${
        dark ? "bg-white/10" : "bg-white"
      }`}
    >
      {children}
    </div>
  );
}

function RowBase({
  dark,
  last,
  children,
  onClick,
}: {
  dark: boolean;
  last?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2.5 ${
        onClick ? "cursor-pointer active:opacity-60" : ""
      } ${last ? "" : dark ? "border-b border-white/10" : "border-b border-black/5"}`}
    >
      {children}
    </div>
  );
}

function IconBadge({ icon, color }: { icon: ReactNode; color: string }) {
  return (
    <div
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
      style={{ background: color }}
    >
      {icon}
    </div>
  );
}

function ToggleRow({
  icon,
  color,
  label,
  checked,
  onChange,
  dark,
  chevron,
}: {
  icon: ReactNode;
  color: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  dark: boolean;
  chevron?: boolean;
}) {
  return (
    <RowBase dark={dark}>
      <IconBadge icon={icon} color={color} />
      <span className="flex-1 text-[16px]">{label}</span>
      {chevron ? (
        <span className={`text-sm ${dark ? "text-white/50" : "text-black/40"}`}>
          {checked ? "开" : "关"}
        </span>
      ) : (
        <Toggle checked={checked} onChange={onChange} />
      )}
      {chevron && <ChevronRight size={18} className="opacity-30" />}
    </RowBase>
  );
}

function SliderRow({
  icon,
  color,
  label,
  value,
  onChange,
  dark,
}: {
  icon: ReactNode;
  color: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
  dark: boolean;
}) {
  return (
    <RowBase dark={dark}>
      <IconBadge icon={icon} color={color} />
      <div className="flex-1">
        <div className="mb-1 text-[16px]">{label}</div>
        <input
          type="range"
          min={0.05}
          max={1}
          step={0.01}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="ios-range w-full"
          style={{
            background: dark
              ? `linear-gradient(90deg,#fff ${value * 100}%, rgba(255,255,255,0.25) ${value * 100}%)`
              : `linear-gradient(90deg,#888 ${value * 100}%, rgba(0,0,0,0.1) ${value * 100}%)`,
          }}
        />
      </div>
    </RowBase>
  );
}

function NavRow({
  icon,
  color,
  label,
  onClick,
  dark,
}: {
  icon: ReactNode;
  color: string;
  label: string;
  onClick: () => void;
  dark: boolean;
}) {
  return (
    <RowBase dark={dark} onClick={onClick}>
      <IconBadge icon={icon} color={color} />
      <span className="flex-1 text-[16px]">{label}</span>
      <ChevronRight size={18} className="opacity-30" />
    </RowBase>
  );
}

function InfoRow({
  label,
  value,
  dark,
}: {
  label: string;
  value: string;
  dark: boolean;
}) {
  return (
    <RowBase dark={dark}>
      <span className="flex-1 text-[16px]">{label}</span>
      <span className={`text-[15px] ${dark ? "text-white/50" : "text-black/40"}`}>
        {value}
      </span>
      <ChevronRight size={18} className="opacity-30" />
    </RowBase>
  );
}
