import { useEffect, useState } from "react";

export interface CountdownState {
  expired: boolean;
  minutes: number;
  seconds: number;
  formatted: string;
}

const TIMER_STORAGE_KEY = "colora_oferta_relampago_fim";

function getOrCreateDeadline(durationMinutes: number): number {
  const durationMs = Math.max(1, durationMinutes) * 60 * 1000;
  const now = Date.now();

  try {
    const saved = window.sessionStorage.getItem(TIMER_STORAGE_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed > now) {
        return parsed;
      }
    }
    const nextDeadline = now + durationMs;
    window.sessionStorage.setItem(TIMER_STORAGE_KEY, String(nextDeadline));
    return nextDeadline;
  } catch {
    return now + durationMs;
  }
}

function computeCountdown(targetMs: number): CountdownState {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.ceil(diff / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => String(n).padStart(2, "0");

  return {
    expired: totalSeconds <= 0,
    minutes,
    seconds,
    formatted: `${pad(minutes)}:${pad(seconds)}`,
  };
}

/**
 * Cronômetro regressivo em minutos e segundos (MM:SS) — ex: 15:00 -> 14:59.
 */
export function useCountdown(durationMinutes: number): CountdownState {
  const [targetMs] = useState<number>(() => getOrCreateDeadline(durationMinutes));
  const [state, setState] = useState<CountdownState>(() => computeCountdown(targetMs));

  useEffect(() => {
    const update = () => setState(computeCountdown(targetMs));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  return state;
}
