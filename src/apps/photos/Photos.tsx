import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Share, Trash2, Heart } from "lucide-react";
import { usePhotosStore, type Photo } from "@/store/photos";
import { formatRelative } from "@/lib/format";

function PhotoTile({ photo }: { photo: Photo }) {
  if (photo.kind === "camera") {
    return <img src={photo.src} alt="" className="h-full w-full object-cover" />;
  }
  const [c1, c2] = photo.src.split("|");
  return (
    <div
      className="h-full w-full"
      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
    />
  );
}

export default function Photos() {
  const photos = usePhotosStore((s) => s.photos);
  const removePhoto = usePhotosStore((s) => s.removePhoto);
  const [active, setActive] = useState<Photo | null>(null);
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  // group by day
  const groups: Record<string, Photo[]> = {};
  photos.forEach((p) => {
    const key = new Date(p.time).toLocaleDateString("zh-CN", {
      month: "long",
      day: "numeric",
    });
    (groups[key] ||= []).push(p);
  });

  return (
    <div className="relative h-full w-full bg-black text-white">
      <div className="ios-scroll h-full overflow-y-auto px-1 pt-14 pb-20">
        <h1 className="px-3 pb-2 text-3xl font-bold">照片</h1>
        <div className="mb-3 flex gap-2 px-3 text-sm">
          <span className="rounded-full bg-white/15 px-3 py-1">年份</span>
          <span className="rounded-full bg-white px-3 py-1 text-black">所有照片</span>
        </div>

        {Object.entries(groups).map(([day, list]) => (
          <div key={day} className="mb-5">
            <div className="px-3 pb-2 text-sm font-medium text-white/70">{day}</div>
            <div className="grid grid-cols-3 gap-[3px]">
              {list.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActive(p)}
                  className="relative aspect-square overflow-hidden"
                >
                  <PhotoTile photo={p} />
                </button>
              ))}
            </div>
          </div>
        ))}
        {photos.length === 0 && (
          <div className="py-24 text-center text-sm opacity-40">相册是空的，去拍几张照片吧</div>
        )}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 flex flex-col bg-black"
          >
            <div className="flex items-center justify-between px-4 pt-14">
              <button onClick={() => setActive(null)} className="flex items-center text-ios-blue">
                <ChevronLeft size={26} />
                <span>相册</span>
              </button>
              <span className="text-xs opacity-50">{formatRelative(active.time)}</span>
              <button className="text-ios-blue"><Share size={20} /></button>
            </div>
            <motion.div
              key={active.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-1 items-center justify-center p-4"
            >
              <div className="max-h-full w-full overflow-hidden rounded-2xl" style={{ aspectRatio: "3/4" }}>
                <PhotoTile photo={active} />
              </div>
            </motion.div>
            <div className="flex items-center justify-around pb-10 pt-2">
              <button
                onClick={() => setLiked((l) => ({ ...l, [active.id]: !l[active.id] }))}
                className="flex flex-col items-center gap-1 text-xs"
              >
                <Heart size={24} className={liked[active.id] ? "text-ios-red" : ""} fill={liked[active.id] ? "currentColor" : "none"} />
                收藏
              </button>
              <button
                onClick={() => { removePhoto(active.id); setActive(null); }}
                className="flex flex-col items-center gap-1 text-xs text-ios-red"
              >
                <Trash2 size={24} />
                删除
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
