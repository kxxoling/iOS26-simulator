import { useState } from "react";
import { Delete, Phone as PhoneIcon, User, Clock, Star } from "lucide-react";
import { useSystemStore } from "@/store/system";

const KEYS = [
  { n: "1", l: "" }, { n: "2", l: "ABC" }, { n: "3", l: "DEF" },
  { n: "4", l: "GHI" }, { n: "5", l: "JKL" }, { n: "6", l: "MNO" },
  { n: "7", l: "PQRS" }, { n: "8", l: "TUV" }, { n: "9", l: "WXYZ" },
  { n: "*", l: "" }, { n: "0", l: "+" }, { n: "#", l: "" },
];

export default function Phone() {
  const [num, setNum] = useState("");
  const push = useSystemStore((s) => s.pushNotification);

  const call = () => {
    if (!num) return;
    push({
      appId: "phone", appName: "电话",
      title: "通话结束", body: `已结束与 ${num} 的通话 · ${Math.floor(Math.random() * 10)}分${Math.floor(Math.random() * 60)}秒`,
    });
    setNum("");
  };

  return (
    <div className="relative flex h-full w-full flex-col bg-black text-white">
      <div className="flex items-center gap-4 px-6 pt-16 text-xs text-white/60">
        <span className="flex items-center gap-1"><Star size={13} /> 收藏</span>
        <span className="flex items-center gap-1"><Clock size={13} /> 最近</span>
        <span className="flex items-center gap-1"><User size={13} /> 通讯录</span>
        <span className="border-b-2 border-ios-blue pb-1 text-white">键盘</span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-8">
        <div className="min-h-[60px] text-center text-4xl font-thin tracking-wide">
          {num || <span className="opacity-30">输入号码</span>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-x-6 gap-y-3 px-10 pb-4">
        {KEYS.map((k) => (
          <button
            key={k.n}
            onClick={() => setNum((n) => (n.length < 13 ? n + k.n : n))}
            className="flex flex-col items-center rounded-full bg-white/10 py-3 active:bg-white/20"
          >
            <span className="text-3xl font-light">{k.n}</span>
            {k.l && <span className="text-[9px] font-semibold tracking-widest text-white/60">{k.l}</span>}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-center gap-16 pb-16">
        <span className="w-12" />
        <button
          onClick={call}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-ios-green shadow-lg"
        >
          <PhoneIcon size={26} fill="currentColor" className="text-white" />
        </button>
        <button
          onClick={() => setNum((n) => n.slice(0, -1))}
          className="flex h-10 w-12 items-center justify-center text-white/70"
        >
          <Delete size={26} />
        </button>
      </div>
    </div>
  );
}
