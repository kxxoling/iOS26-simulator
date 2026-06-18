import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  ListMusic,
  Volume2,
} from "lucide-react";
import { useMusicStore, useCurrentTrack } from "@/store/music";
import { formatTime } from "@/lib/format";

export default function Music() {
  const track = useCurrentTrack();
  const playing = useMusicStore((s) => s.playing);
  const position = useMusicStore((s) => s.position);
  const repeat = useMusicStore((s) => s.repeat);
  const shuffle = useMusicStore((s) => s.shuffle);
  const toggle = useMusicStore((s) => s.toggle);
  const next = useMusicStore((s) => s.next);
  const prev = useMusicStore((s) => s.prev);
  const setPosition = useMusicStore((s) => s.setPosition);
  const seek = useMusicStore((s) => s.seek);
  const toggleRepeat = useMusicStore((s) => s.toggleRepeat);
  const toggleShuffle = useMusicStore((s) => s.toggleShuffle);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showList, setShowList] = useState(false);

  // build a synthetic audio source via oscillator + gain so visuals + progress work without files
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setPosition(audio.currentTime);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", () => next());
    return () => {
      audio.removeEventListener("timeupdate", onTime);
    };
  }, [next, setPosition]);

  return (
    <div
      className="relative h-full w-full overflow-hidden text-white"
      style={{
        background: `linear-gradient(160deg, ${track.color} 0%, ${track.color2} 60%, #0a0a14 130%)`,
      }}
    >
      {/* blurred cover backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60 blur-3xl"
        style={{
          background: `radial-gradient(60% 50% at 50% 30%, ${track.color}aa, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col px-7 pt-14">
        <div className="text-center">
          <div className="text-xs uppercase tracking-widest text-white/60">
            正在播放
          </div>
          <div className="mt-1 text-base font-semibold">{track.album}</div>
        </div>

        {/* Album art */}
        <motion.div
          animate={{ rotate: playing ? 360 : 0 }}
          transition={{
            duration: 24,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
          className="mx-auto mt-6 aspect-square w-64 overflow-hidden rounded-3xl shadow-2xl"
          style={{
            background: `linear-gradient(135deg, ${track.color}, ${track.color2})`,
            animationPlayState: playing ? "running" : "paused",
          }}
        >
          <div className="flex h-full w-full items-center justify-center">
            <Spectrum active={playing} color="#ffffff" />
          </div>
        </motion.div>

        {/* Track info */}
        <div className="mt-7 text-center">
          <div className="text-2xl font-bold tracking-tight">{track.title}</div>
          <div className="text-base text-white/70">{track.artist}</div>
        </div>

        {/* Progress */}
        <div className="mt-5">
          <input
            type="range"
            min={0}
            max={track.duration}
            step={0.1}
            value={Math.min(position, track.duration)}
            onChange={(e) => seek(Number(e.target.value))}
            className="ios-range w-full"
            style={{ accentColor: "#fff" }}
          />
          <div className="mt-1 flex justify-between text-[11px] tabular-nums text-white/60">
            <span>{formatTime(position)}</span>
            <span>-{formatTime(Math.max(0, track.duration - position))}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-4 flex items-center justify-between px-2">
          <button onClick={toggleShuffle} aria-label="shuffle">
            <Shuffle
              size={20}
              className={shuffle ? "text-ios-yellow" : "text-white/70"}
              fill={shuffle ? "currentColor" : "none"}
            />
          </button>
          <button onClick={prev} aria-label="上一首">
            <SkipBack size={34} fill="currentColor" />
          </button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black shadow-lg"
          >
            {playing ? (
              <Pause size={28} fill="currentColor" />
            ) : (
              <Play size={28} fill="currentColor" className="ml-1" />
            )}
          </motion.button>
          <button onClick={next} aria-label="下一首">
            <SkipForward size={34} fill="currentColor" />
          </button>
          <button onClick={toggleRepeat} aria-label="repeat">
            {repeat === "one" ? (
              <Repeat1 size={20} className="text-ios-yellow" fill="currentColor" />
            ) : (
              <Repeat
                size={20}
                className={repeat === "all" ? "text-ios-yellow" : "text-white/70"}
                fill={repeat === "all" ? "currentColor" : "none"}
              />
            )}
          </button>
        </div>

        {/* Volume */}
        <div className="mt-5 flex items-center gap-2">
          <Volume2 size={16} className="text-white/60" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            defaultValue={0.6}
            className="ios-range w-full"
            style={{ accentColor: "#ffffffaa" }}
          />
        </div>

        {/* Up next */}
        <button
          onClick={() => setShowList((v) => !v)}
          className="mt-auto mb-10 flex items-center justify-center gap-2 text-xs text-white/70"
        >
          <ListMusic size={14} />
          播放列表
        </button>
      </div>

      {/* Playlist sheet */}
      <AnimateList open={showList} onClose={() => setShowList(false)} />

      {/* hidden audio element drives timing/spectrum (silent oscillator-based) */}
      <AudioEngine audioRef={audioRef} />
    </div>
  );
}

import { AnimatePresence } from "motion/react";
import { useMusicStore as useMusic, tracks } from "@/store/music";

function AnimateList({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const currentIndex = useMusic((s) => s.currentIndex);
  const selectTrack = useMusic((s) => s.selectTrack);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 380, damping: 38 }}
          className="absolute inset-x-0 bottom-0 z-30 max-h-[60%] overflow-hidden rounded-t-3xl glass-dark p-4 pb-10 text-white"
        >
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/30" />
          <div className="ios-scroll max-h-full space-y-1">
            {tracks.map((t, i) => (
              <button
                key={t.id}
                onClick={() => {
                  selectTrack(i);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left ${
                  i === currentIndex ? "bg-white/15" : "hover:bg-white/5"
                }`}
              >
                <div
                  className="h-10 w-10 rounded-lg"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color2})` }}
                />
                <div className="flex-1">
                  <div className="text-sm font-medium">{t.title}</div>
                  <div className="text-xs text-white/60">{t.artist}</div>
                </div>
                <span className="text-xs tabular-nums text-white/50">
                  {formatTime(t.duration)}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Drives playback timing + spectrum using the Web Audio API oscillator.
 * Produces a soft pad tone so the visualizer has real data, kept very quiet.
 */
function AudioEngine({
  audioRef,
}: {
  audioRef: React.RefObject<HTMLAudioElement | null>;
}) {
  const playing = useMusic((s) => s.playing);
  const position = useMusic((s) => s.position);
  const next = useMusic((s) => s.next);
  const track = useCurrentTrack();
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);

  // expose a fake "audio" element-like via ref for progress UI? We use store instead.

  useEffect(() => {
    if (!ctxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new Ctx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(ctx.destination);
      gain.connect(analyser);
      ctxRef.current = ctx;
      gainRef.current = gain;
      analyserRef.current = analyser;
      // expose analyser globally for Spectrum
      (window as unknown as { __musicAnalyser?: AnalyserNode }).__musicAnalyser =
        analyser;
    }
  }, []);

  useEffect(() => {
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    if (!ctx || !gain) return;

    if (playing) {
      ctx.resume();
      // create oscillator per track with chord-ish overtones
      if (oscRef.current) {
        try {
          oscRef.current.stop();
        } catch {
          /* noop */
        }
      }
      const base = 120 + (track.id.charCodeAt(1) % 6) * 30;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = base;
      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.value = base * 1.5;
      const merger = ctx.createGain();
      merger.gain.value = 0.5;
      osc.connect(merger);
      osc2.connect(merger);
      merger.connect(gain);
      osc.start();
      osc2.start();
      oscRef.current = osc;
      (gainRef as unknown as { osc2?: OscillatorNode }).osc2 = osc2;

      // fade in
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.4);
    } else {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
    }
  }, [playing, track.id]);

  // progress ticker
  useEffect(() => {
    let last = performance.now();
    const tick = (t: number) => {
      const dt = (t - last) / 1000;
      last = t;
      if (playing) {
        const { position: pos, setPosition, playlist, currentIndex } =
          useMusic.getState();
        const np = pos + dt;
        const dur = playlist[currentIndex]?.duration ?? 200;
        if (np >= dur) {
          next();
        } else {
          setPosition(np);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, next]);

  // cleanup
  useEffect(() => {
    return () => {
      const osc2 = (gainRef as unknown as { osc2?: OscillatorNode }).osc2;
      try {
        oscRef.current?.stop();
        osc2?.stop();
      } catch {
        /* noop */
      }
      ctxRef.current?.close();
    };
  }, []);

  void audioRef;
  void position;
  return null;
}

function Spectrum({ active, color }: { active: boolean; color: string }) {
  const bars = 24;
  const [heights, setHeights] = useState<number[]>(() =>
    Array.from({ length: bars }, () => 0.2)
  );
  useEffect(() => {
    let raf = 0;
    const analyser = (
      window as unknown as { __musicAnalyser?: AnalyserNode }
    ).__musicAnalyser;
    const data = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
    const tick = () => {
      if (analyser && data && active) {
        analyser.getByteFrequencyData(data);
        const h: number[] = [];
        for (let i = 0; i < bars; i++) {
          const idx = Math.floor((i / bars) * data.length);
          h.push(Math.max(0.08, (data[idx] / 255) * 0.9));
        }
        setHeights(h);
      } else if (active) {
        // fallback pseudo spectrum
        setHeights((prev) =>
          prev.map((_, i) => 0.3 + Math.abs(Math.sin(Date.now() / 300 + i)) * 0.55)
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <div className="flex h-20 items-end justify-center gap-1 px-6">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-1.5 rounded-full"
          style={{
            height: `${h * 100}%`,
            background: color,
            opacity: 0.85,
            transition: "height 90ms linear",
          }}
        />
      ))}
    </div>
  );
}
