import { Search, Navigation, Locate, Layers } from "lucide-react";

export default function Maps() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Stylized map */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#e8f0e3 0%,#d8e8d0 40%,#c8e0d8 100%)" }}>
        <svg className="absolute inset-0 h-full w-full opacity-60">
          {/* water */}
          <path d="M0,520 Q150,480 300,540 T390,560 L390,844 L0,844 Z" fill="#aed6e8" />
          {/* parks */}
          <circle cx="80" cy="220" r="60" fill="#bfe3b0" />
          <circle cx="320" cy="160" r="44" fill="#bfe3b0" />
          {/* roads */}
          <g stroke="#fff" strokeWidth="10" fill="none" opacity="0.95">
            <path d="M-20,120 L410,140" />
            <path d="M-20,300 L410,320" />
            <path d="M-20,440 L410,460" />
            <path d="M90,-20 L120,860" />
            <path d="M260,-20 L280,860" />
          </g>
          <g stroke="#f6c945" strokeWidth="4" fill="none" opacity="0.9">
            <path d="M-20,210 Q200,230 410,200" />
            <path d="M180,-20 Q200,400 220,860" />
          </g>
        </svg>

        {/* Pins */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ios-red text-white shadow-lg">
            <span className="text-sm">📍</span>
          </div>
        </div>
        <div className="absolute left-[30%] top-[35%]">
          <div className="h-3 w-3 rounded-full border-2 border-white bg-ios-blue shadow" />
        </div>
      </div>

      {/* Search */}
      <div className="absolute left-1/2 top-14 z-10 flex w-[88%] -translate-x-1/2 items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-lg">
        <Search size={18} className="text-neutral-400" />
        <input
          placeholder="搜索地点"
          className="w-full bg-transparent text-sm text-neutral-800 outline-none"
        />
        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-ios-blue to-ios-purple" />
      </div>

      {/* Controls */}
      <div className="absolute bottom-32 right-4 z-10 flex flex-col gap-2">
        <button className="glass flex h-11 w-11 items-center justify-center rounded-2xl">
          <Locate size={20} className="text-ios-blue" />
        </button>
        <button className="glass flex h-11 w-11 items-center justify-center rounded-2xl">
          <Navigation size={18} className="text-ios-blue" />
        </button>
        <button className="glass flex h-11 w-11 items-center justify-center rounded-2xl">
          <Layers size={18} className="text-ios-blue" />
        </button>
      </div>

      {/* Place card */}
      <div className="absolute inset-x-3 bottom-8 z-10 rounded-3xl bg-white p-4 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-lg font-bold text-black">深圳湾公园</div>
            <div className="text-xs text-neutral-500">海滨长廊 · 开放时间 全天</div>
            <div className="mt-1 text-xs text-neutral-500">⭐ 4.8 · 距离 2.3 公里</div>
          </div>
          <button className="rounded-full bg-ios-blue px-4 py-2 text-xs font-semibold text-white">
            路线
          </button>
        </div>
      </div>
    </div>
  );
}
