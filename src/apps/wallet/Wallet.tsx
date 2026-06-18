import { useState } from "react";
import { Plus, CreditCard, Ticket, Plane, KeyRound } from "lucide-react";

const CARDS = [
  { id: "c1", bank: "Apple Card", num: "•••• 4262", color: "linear-gradient(135deg,#f5f5f7,#d8d8da)", text: "#000", bal: "¥ 8,420.50" },
  { id: "c2", bank: "招商银行", num: "•••• 8893", color: "linear-gradient(135deg,#c0392b,#922b21)", text: "#fff", bal: "¥ 12,830.00" },
  { id: "c3", bank: "交通银行", num: "•••• 1024", color: "linear-gradient(135deg,#1c2c4d,#0a84ff)", text: "#fff", bal: "¥ 3,210.75" },
];

export default function Wallet() {
  const [active, setActive] = useState(0);
  return (
    <div className="relative h-full w-full bg-black text-white">
      <div className="flex items-center justify-between px-4 pt-14 pb-2">
        <h1 className="text-3xl font-bold">钱包</h1>
        <button className="text-ios-yellow"><Plus size={22} /></button>
      </div>

      <div className="relative mt-6 h-[200px]">
        {CARDS.map((c, i) => {
          const offset = i - active;
          return (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className="absolute left-1/2 top-0 h-44 w-[88%] -translate-x-1/2 overflow-hidden rounded-3xl p-5 text-left shadow-2xl transition-all duration-500"
              style={{
                background: c.color,
                color: c.text,
                transform: `translateX(-50%) translateY(${offset * 28}px) scale(${1 - Math.abs(offset) * 0.06})`,
                zIndex: 10 - Math.abs(offset),
                opacity: Math.abs(offset) > 2 ? 0 : 1,
              }}
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-semibold opacity-80">{c.bank}</span>
                <span className="text-xs opacity-60">{c.num}</span>
              </div>
              <div className="mt-8 text-3xl font-bold tracking-tight">{c.bal}</div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs opacity-60">**** {c.num.slice(-4)}</span>
                <CreditCard size={28} className="opacity-70" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-4 gap-3 px-6 text-center text-xs">
        <Action icon={<Ticket size={22} />} label="凭证" />
        <Action icon={<Plane size={22} />} label="登机牌" />
        <Action icon={<KeyRound size={22} />} label="钥匙" />
        <Action icon={<Plus size={22} />} label="添加" />
      </div>

      <div className="mt-6 px-5 text-xs text-white/50">最近的交易将显示在这里</div>
    </div>
  );
}

function Action({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/5 py-3 text-ios-yellow">
      {icon}
      <span className="text-white/70">{label}</span>
    </button>
  );
}
