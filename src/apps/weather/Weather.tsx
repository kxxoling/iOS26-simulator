import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Sunrise, Sunset } from "lucide-react";

const HOURLY = [
  { t: "现在", temp: 26, icon: "sun" },
  { t: "14时", temp: 27, icon: "sun" },
  { t: "15时", temp: 28, icon: "cloud" },
  { t: "16时", temp: 28, icon: "cloud" },
  { t: "17时", temp: 27, icon: "cloud" },
  { t: "18时", temp: 25, icon: "rain" },
  { t: "19时", temp: 23, icon: "rain" },
  { t: "20时", temp: 22, icon: "cloud" },
  { t: "21时", temp: 21, icon: "cloud" },
  { t: "22时", temp: 20, icon: "cloud" },
];

const DAILY = [
  { d: "今天", hi: 29, lo: 19, icon: "sun" },
  { d: "周二", hi: 28, lo: 18, icon: "cloud" },
  { d: "周三", hi: 26, lo: 17, icon: "rain" },
  { d: "周四", hi: 25, lo: 16, icon: "rain" },
  { d: "周五", hi: 27, lo: 18, icon: "cloud" },
  { d: "周六", hi: 30, lo: 20, icon: "sun" },
  { d: "周日", hi: 31, lo: 21, icon: "sun" },
];

function WIcon({ k, size = 24 }: { k: string; size?: number }) {
  if (k === "sun") return <Sun size={size} className="text-ios-yellow" fill="currentColor" />;
  if (k === "rain") return <CloudRain size={size} className="text-ios-blue" />;
  return <Cloud size={size} className="text-white/80" />;
}

export default function Weather() {
  return (
    <div className="relative h-full w-full overflow-hidden text-white"
      style={{ background: "linear-gradient(180deg,#0a6cff 0%,#1c2c4d 55%,#0a0a1a 100%)" }}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-6 top-24 h-40 w-40 rounded-full bg-ios-yellow/40 blur-3xl" />
        <div className="absolute -left-10 top-1/2 h-56 w-56 rounded-full bg-ios-blue/40 blur-3xl" />
      </div>

      <div className="ios-scroll relative z-10 h-full overflow-y-auto px-5 pt-16 pb-24">
        <div className="text-center">
          <div className="text-2xl font-medium">深圳</div>
          <div className="mt-1 text-[88px] font-thin leading-none tracking-tighter">26°</div>
          <div className="text-lg">晴朗</div>
          <div className="text-sm text-white/80">最高 29° · 最低 19°</div>
        </div>

        {/* Hourly */}
        <div className="glass-dark mt-6 rounded-3xl p-4">
          <div className="border-b border-white/10 pb-2 text-xs text-white/70">
            ☁️ 部分多云。夜间将有小雨
          </div>
          <div className="mt-3 flex justify-between gap-1 overflow-x-auto">
            {HOURLY.map((h) => (
              <div key={h.t} className="flex min-w-[44px] flex-col items-center gap-2">
                <span className="text-xs text-white/80">{h.t}</span>
                <WIcon k={h.icon} size={22} />
                <span className="text-sm font-medium">{h.temp}°</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily */}
        <div className="glass-dark mt-4 rounded-3xl p-2">
          {DAILY.map((d, i) => (
            <div
              key={d.d}
              className={`flex items-center gap-3 px-3 py-2.5 ${
                i !== DAILY.length - 1 ? "border-b border-white/10" : ""
              }`}
            >
              <span className="w-12 text-sm">{d.d}</span>
              <WIcon k={d.icon} size={22} />
              <span className="w-8 text-right text-sm text-white/60">{d.lo}°</span>
              <div className="relative h-1.5 flex-1 rounded-full bg-white/15">
                <div
                  className="absolute h-full rounded-full"
                  style={{
                    left: `${(d.lo - 15) * 4}%`,
                    width: `${(d.hi - d.lo) * 6}%`,
                    background: "linear-gradient(90deg,#0a84ff,#ffd60a)",
                  }}
                />
              </div>
              <span className="w-8 text-sm font-medium">{d.hi}°</span>
            </div>
          ))}
        </div>

        {/* Detail grid */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Detail icon={<Wind size={18} />} label="风速" value="12 km/h" />
          <Detail icon={<Droplets size={18} />} label="湿度" value="62%" />
          <Detail icon={<Eye size={18} />} label="能见度" value="10 km" />
          <Detail icon={<Sun size={18} />} label="紫外线" value="5 中等" />
          <Detail icon={<Sunrise size={18} />} label="日出" value="05:42" />
          <Detail icon={<Sunset size={18} />} label="日落" value="19:08" />
        </div>
      </div>
    </div>
  );
}

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="glass-dark rounded-2xl p-4">
      <div className="flex items-center gap-1.5 text-xs text-ios-blue">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-2 text-2xl font-light">{value}</div>
    </div>
  );
}
