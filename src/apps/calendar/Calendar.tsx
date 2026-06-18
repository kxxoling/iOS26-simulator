import { useState } from "react";
import { ChevronLeft, ChevronRight, Search, Plus } from "lucide-react";

const WD = ["日", "一", "二", "三", "四", "五", "六"];

export default function Calendar() {
  const today = new Date();
  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = cursor.toLocaleDateString("zh-CN", { year: "numeric", month: "long" });

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isToday = (d: number) =>
    d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const dots: Record<number, string> = { 3: "#0a84ff", 12: "#ff375f", 18: "#30d158", 25: "#ff9f0a" };

  return (
    <div className="relative flex h-full w-full flex-col bg-black text-white">
      <div className="flex items-center justify-between px-4 pt-14 pb-2">
        <div className="flex items-center gap-1">
          <ChevronLeft size={22} className="text-ios-red" onClick={() => setCursor(new Date(year, month - 1, 1))} />
          <span className="text-ios-red">今天</span>
        </div>
        <button className="text-ios-red"><Search size={20} /></button>
      </div>

      <div className="px-4">
        <div className="text-2xl font-bold text-ios-red">{monthName}</div>
      </div>

      <div className="mt-3 grid grid-cols-7 border-b border-white/10 px-2 pb-2 text-center text-[11px] text-white/50">
        {WD.map((w) => <div key={w}>{w}</div>)}
      </div>

      <div className="grid flex-1 grid-cols-7 gap-y-1 px-2 pt-2">
        {cells.map((d, i) => (
          <div key={i} className="flex flex-col items-center">
            {d && (
              <>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[15px] ${
                    isToday(d) ? "bg-ios-red font-semibold text-white" : "text-white"
                  }`}
                >
                  {d}
                </div>
                {dots[d] && <span className="mt-0.5 h-1 w-1 rounded-full" style={{ background: dots[d] }} />}
              </>
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 px-4 pb-12 pt-3">
        <div className="text-xs font-semibold text-white/50">今日日程</div>
        <div className="mt-2 space-y-2">
          <Event time="09:00" title="设计评审" color="#0a84ff" />
          <Event time="14:30" title="iOS 26 体验" color="#ff375f" />
          <Event time="19:00" title="健身" color="#30d158" />
        </div>
      </div>

      <button className="absolute bottom-24 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-ios-red text-white shadow-xl">
        <Plus size={26} />
      </button>
    </div>
  );
}

function Event({ time, title, color }: { time: string; title: string; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 text-xs text-white/60">{time}</div>
      <div className="flex flex-1 items-center gap-2 rounded-lg px-3 py-2" style={{ background: `${color}22` }}>
        <span className="h-8 w-1 rounded-full" style={{ background: color }} />
        <span className="text-sm">{title}</span>
      </div>
    </div>
  );
}

void ChevronRight;
