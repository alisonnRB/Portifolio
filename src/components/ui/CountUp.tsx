"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/hooks";

/** Conta de zero até o valor quando `start` fica verdadeiro. */
export default function CountUp({ value, start }: { value: number; start: boolean }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = prefersReducedMotion() ? 1 : 1100;
    let raf = 0;
    let first: number | null = null;
    const tick = (now: number) => {
      first ??= now;
      const progress = Math.min((now - first) / duration, 1);
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  return (
    <>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
