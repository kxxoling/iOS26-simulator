import { useEffect, useRef, useState } from "react";
import { Send, Plus, Search } from "lucide-react";

interface Msg { id: number; from: "me" | "them"; text: string; time: number; }

const REPLIES = [
  "好的，收到啦 👍",
  "听起来不错！",
  "液态玻璃真的太好看了 ✨",
  "我们什么时候见面？",
  "哈哈哈 😄",
  "我也是这么想的",
  "稍后回复你",
  "这个主意很棒！",
];

export default function Messages() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 1, from: "them", text: "嘿！你试过 iOS 26 的液态玻璃了吗？", time: Date.now() - 600000 },
    { id: 2, from: "me", text: "刚在体验，效果超惊艳 🔥", time: Date.now() - 300000 },
    { id: 3, from: "them", text: "控制中心和 Siri 的玻璃质感特别赞", time: Date.now() - 120000 },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    // Scroll only inside the messages container — never bubble to body,
    // which would push the whole device frame up.
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const id = Date.now();
    setMsgs((m) => [...m, { id, from: "me", text, time: Date.now() }]);
    setInput("");
    setTimeout(() => {
      const reply = REPLIES[Math.floor(Math.random() * REPLIES.length)];
      setMsgs((m) => [
        ...m,
        { id: id + 1, from: "them", text: reply, time: Date.now() },
      ]);
    }, 900 + Math.random() * 800);
  };

  return (
    <div className="relative flex h-full w-full flex-col bg-black text-white">
      <div className="flex items-center justify-between px-4 pt-14 pb-2">
        <button className="text-ios-blue"><Plus size={22} /></button>
        <div className="flex flex-col items-center">
          <div className="text-sm font-semibold">Aria</div>
          <div className="text-[10px] text-white/50">👋 最近在线</div>
        </div>
        <button className="text-ios-blue"><Search size={20} /></button>
      </div>

      <div ref={scrollRef} className="ios-scroll flex-1 overflow-y-auto px-3 py-2">
        {msgs.map((m) => (
          <div key={m.id} className={`mb-1.5 flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] rounded-3xl px-4 py-2 text-[15px] ${
                m.from === "me"
                  ? "bg-ios-blue text-white rounded-br-lg"
                  : "bg-neutral-700 text-white rounded-bl-lg"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-2 px-3 pb-10 pt-2">
        <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-700 text-white">
          <Plus size={18} />
        </button>
        <div className="flex flex-1 items-center rounded-full border border-white/20 px-4 py-1.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="iMessage"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-white/40"
          />
          {input.trim() && (
            <button onClick={send} className="text-ios-blue">
              <Send size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
