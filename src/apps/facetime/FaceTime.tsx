import { useEffect, useState } from "react";
import { Phone, Video, Mic, MicOff, VideoOff, PhoneOff } from "lucide-react";

export default function FaceTime() {
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [calling, setCalling] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      if (!calling) setDuration((d) => d + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [calling]);

  const mm = Math.floor(duration / 60).toString().padStart(2, "0");
  const ss = (duration % 60).toString().padStart(2, "0");

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-neutral-800 to-black text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-ios-green/30 blur-3xl" />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center pt-28">
        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-ios-green to-ios-mint text-5xl">
          🧑
        </div>
        <div className="mt-5 text-2xl font-semibold">Aria Chen</div>
        <div className="mt-1 text-sm text-white/70">
          {calling ? "正在呼叫…" : `${mm}:${ss}`}
        </div>
      </div>

      {calling ? (
        <div className="absolute inset-x-0 bottom-20 z-10 flex items-center justify-center gap-16">
          <button onClick={() => setCalling(false)} className="flex h-16 w-16 items-center justify-center rounded-full bg-ios-red">
            <PhoneOff size={26} />
          </button>
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-16 z-10 flex items-center justify-center gap-6">
          <Btn active={!muted} onClick={() => setMuted((m) => !m)} off={<MicOff size={24} />} on={<Mic size={24} />} />
          <Btn active={!camOff} onClick={() => setCamOff((c) => !c)} off={<VideoOff size={24} />} on={<Video size={24} />} />
          <button onClick={() => setCalling(true)} className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
            <Video size={24} />
          </button>
          <button onClick={() => setCalling(true)} className="flex h-16 w-16 items-center justify-center rounded-full bg-ios-red">
            <PhoneOff size={26} />
          </button>
        </div>
      )}

      <div className="absolute left-0 right-0 top-14 z-10 flex justify-center text-xs text-white/50">
        FaceTime 通话
      </div>
      <div className="absolute right-4 top-20 z-10 h-32 w-24 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-ios-blue to-ios-purple" />
    </div>
  );
}

function Btn({
  active, onClick, off, on,
}: {
  active: boolean; onClick: () => void; off: React.ReactNode; on: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex h-16 w-16 items-center justify-center rounded-full ${active ? "bg-white/15" : "bg-white text-black"}`}
    >
      {active ? on : off}
    </button>
  );
}

void Phone;
