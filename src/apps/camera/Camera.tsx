import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "motion/react";
import {
  RefreshCw,
  Zap,
  ZapOff,
  Image as ImageIcon,
  Settings2,
  Aperture,
} from "lucide-react";
import { usePhotosStore } from "@/store/photos";
import { useSystemStore } from "@/store/system";

const FILTERS = [
  { id: "none", name: "原图", css: "none" },
  { id: "vivid", name: "鲜明", css: "saturate(1.5) contrast(1.1)" },
  { id: "mono", name: "单色", css: "grayscale(1) contrast(1.1)" },
  { id: "warm", name: "暖调", css: "sepia(0.4) saturate(1.3)" },
  { id: "cool", name: "冷调", css: "hue-rotate(-15deg) saturate(1.2)" },
  { id: "vintage", name: "怀旧", css: "sepia(0.5) contrast(0.9) brightness(1.1)" },
];

export default function Camera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [facing, setFacing] = useState<"user" | "environment">("environment");
  const [flash, setFlash] = useState(false);
  const [filter, setFilter] = useState(FILTERS[0]);
  const [shot, setShot] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [shooting, setShooting] = useState(false);
  const addPhoto = usePhotosStore((s) => s.addPhoto);
  const pushNotification = useSystemStore((s) => s.pushNotification);
  const lastPhoto = usePhotosStore((s) => s.photos[0]);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const start = useCallback(async () => {
    setError(null);
    stop();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
    } catch {
      setError(
        "无法访问摄像头。请在浏览器地址栏允许摄像头权限后重试。"
      );
    }
  }, [facing, stop]);

  useEffect(() => {
    start();
    return stop;
  }, [start, stop]);

  const capture = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    setShooting(true);
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.filter = filter.css === "none" ? "none" : filter.css;
    if (facing === "user") {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);
    if (flash) {
      ctx.fillStyle = "rgba(255,255,255,0.25)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    const url = canvas.toDataURL("image/jpeg", 0.85);
    addPhoto(url);
    setShot(url);
    pushNotification({
      appId: "camera",
      appName: "相机",
      title: "已保存到相册",
      body: "一张新照片已保存到「照片」App",
    });
    setTimeout(() => {
      setShot(null);
      setShooting(false);
    }, 700);
  };

  const flip = () => {
    setFacing((f) => (f === "user" ? "environment" : "user"));
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-black text-white">
      {/* Viewfinder */}
      <video
        ref={videoRef}
        playsInline
        muted
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          filter: filter.css === "none" ? undefined : filter.css,
          transform: facing === "user" ? "scaleX(-1)" : undefined,
        }}
      />

      {/* Flash overlay */}
      {shooting && <div className="absolute inset-0 z-20 bg-white animate-[flash_0.3s_ease-out]" />}
      <style>{`@keyframes flash{0%{opacity:0}30%{opacity:0.9}100%{opacity:0}}`}</style>

      {/* Error / fallback */}
      {error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-10 text-center">
          <Aperture size={56} className="text-white/40" />
          <p className="text-sm text-white/70">{error}</p>
          <button
            onClick={start}
            className="mt-2 rounded-full bg-white/15 px-5 py-2 text-sm"
          >
            重试
          </button>
        </div>
      )}

      {/* Top bar */}
      <div className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between px-6 pt-14">
        <button
          onClick={() => setFlash((f) => !f)}
          className="flex h-9 w-9 items-center justify-center rounded-full glass-dark"
        >
          {flash ? <Zap size={18} fill="currentColor" className="text-ios-yellow" /> : <ZapOff size={18} />}
        </button>
        <span className="text-xs font-medium uppercase tracking-widest text-white/80">
          {filter.name}
        </span>
        <button className="flex h-9 w-9 items-center justify-center rounded-full glass-dark">
          <Settings2 size={18} />
        </button>
      </div>

      {/* Filters strip */}
      <div className="absolute left-0 right-0 top-[88px] z-30 flex justify-center gap-2 overflow-x-auto px-4">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] ${
              f.id === filter.id ? "bg-white/90 text-black" : "glass-dark text-white/80"
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>

      {/* Last shot preview + capture */}
      <div className="absolute bottom-0 left-0 right-0 z-30 pb-8 pt-4">
        <div className="mb-4 flex items-center justify-center gap-1.5">
          {["视频", "照片", "人像", "全景"].map((m, i) => (
            <span
              key={m}
              className={`text-xs ${
                i === 1 ? "font-semibold text-ios-yellow" : "text-white/60"
              }`}
            >
              {m}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between px-9">
          {/* thumbnail */}
          <div className="h-12 w-12 overflow-hidden rounded-xl border border-white/30 bg-white/10">
            {shot ? (
              <img src={shot} alt="" className="h-full w-full object-cover" />
            ) : lastPhoto && lastPhoto.kind === "camera" ? (
              <img src={lastPhoto.src} alt="" className="h-full w-full object-cover" />
            ) : null}
          </div>

          {/* shutter */}
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={capture}
            className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border-[4px] border-white"
            aria-label="拍摄"
          >
            <span
              className="h-[58px] w-[58px] rounded-full bg-white transition-all"
              style={{ transform: shooting ? "scale(0.7)" : "scale(1)" }}
            />
          </motion.button>

          {/* flip */}
          <button
            onClick={flip}
            className="flex h-12 w-12 items-center justify-center rounded-full glass-dark"
            aria-label="切换摄像头"
          >
            <RefreshCw size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}

void ImageIcon;
