import { useEffect, useState } from "react";

/** Returns a Date that updates every `intervalMs` (default 1s). */
export function useClock(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function formatTime(d: Date, withSeconds = false): string {
  const h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, "0");
  const hh = h.toString().padStart(2, "0");
  return withSeconds ? `${hh}:${m}:${d.getSeconds().toString().padStart(2, "0")}` : `${hh}:${m}`;
}

export function formatTime12(d: Date): { h: string; m: string } {
  let h = d.getHours();
  h = h % 12;
  if (h === 0) h = 12;
  return {
    h: h.toString(),
    m: d.getMinutes().toString().padStart(2, "0"),
  };
}
