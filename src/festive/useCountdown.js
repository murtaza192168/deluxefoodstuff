import { useEffect, useState } from "react";
import { SEASONS } from "./season";

export const MIDNIGHT = Date.parse(SEASONS.newYear.midnight);
export const NEW_YEAR = 2027;

// Ticks every second; returns what is left until midnight in Mumbai on 31 December.
export default function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, MIDNIGHT - now);
  return {
    arrived: left === 0,
    d: Math.floor(left / 86400000),
    h: Math.floor(left / 3600000) % 24,
    m: Math.floor(left / 60000) % 60,
    s: Math.floor(left / 1000) % 60,
  };
}
