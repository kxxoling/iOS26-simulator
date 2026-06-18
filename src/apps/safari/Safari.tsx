import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw, Plus, Lock, Search, Share } from "lucide-react";

const BOOKMARKS = [
  { name: "Apple", url: "https://www.apple.com", color: "#000000", icon: "" },
  { name: "维基百科", url: "https://zh.wikipedia.org", color: "#000", icon: "W" },
  { name: "MDN", url: "https://developer.mozilla.org", color: "#000", icon: "M" },
  { name: "Dribbble", url: "https://dribbble.com", color: "#ea4c89", icon: "Dr" },
  { name: "GitHub", url: "https://github.com", color: "#24292e", icon: "" },
  { name: "知乎", url: "https://www.zhihu.com", color: "#0084ff", icon: "知" },
];

export default function Safari() {
  const [url, setUrl] = useState("");
  const [current, setCurrent] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const go = (target: string) => {
    let u = target;
    if (!/^https?:\/\//.test(u)) u = "https://" + u;
    setCurrent(u);
    setUrl(u);
  };

  return (
    <div className="relative flex h-full w-full flex-col bg-neutral-100 text-black">
      {/* Web view */}
      <div className="relative flex-1 overflow-hidden bg-white">
        {current ? (
          <iframe
            key={reloadKey}
            src={current}
            className="h-full w-full border-0"
            title="网页"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        ) : (
          <StartPage onOpen={go} />
        )}
      </div>

      {/* URL bar */}
      <div className="flex items-center gap-2 bg-neutral-200/80 px-3 py-2 backdrop-blur">
        <button onClick={() => setCurrent(null)} className="text-ios-blue">
          <ChevronLeft size={20} />
        </button>
        <button className="text-ios-blue/40"><ChevronRight size={20} /></button>
        <div className="flex flex-1 items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-sm">
          <Lock size={12} className="text-neutral-500" />
          <input
            value={url.replace(/^https?:\/\//, "")}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && url && go(url)}
            placeholder="搜索或输入网站名称"
            className="w-full bg-transparent text-center outline-none"
          />
        </div>
        <button onClick={() => setReloadKey((k) => k + 1)} className="text-ios-blue">
          <RotateCw size={18} />
        </button>
        <button className="text-ios-blue"><Share size={18} /></button>
      </div>
      <div className="flex h-6 items-center justify-center bg-neutral-200" />
    </div>
  );
}

function StartPage({ onOpen }: { onOpen: (u: string) => void }) {
  return (
    <div className="ios-scroll h-full overflow-y-auto bg-neutral-100 px-5 pb-8 pt-16">
      <div className="mb-4 flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-sm text-neutral-400">
        <Search size={16} />
        <span>搜索或输入网站名称</span>
      </div>
      <div className="text-xs font-semibold text-neutral-500">个人收藏</div>
      <div className="mt-3 grid grid-cols-4 gap-4">
        {BOOKMARKS.map((b) => (
          <button key={b.name} onClick={() => onOpen(b.url)} className="flex flex-col items-center gap-1.5">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl font-bold text-white shadow-sm"
              style={{ background: b.color }}
            >
              {b.icon || b.name[0]}
            </div>
            <span className="text-xs text-neutral-700">{b.name}</span>
          </button>
        ))}
        <button className="flex flex-col items-center gap-1.5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-300 text-neutral-500">
            <Plus size={24} />
          </div>
          <span className="text-xs text-neutral-500">添加</span>
        </button>
      </div>
    </div>
  );
}
