"use client";

import { useEffect, useRef, useState } from "react";

export function useCountUp(end: string, duration = 2000, startOnView = true) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!startOnView || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [startOnView, started]);

  useEffect(() => {
    if (!started) return;

    let startTime: number | undefined;
    const numericEnd = parseFloat(String(end).replace(/[^0-9.]/g, ""));

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.floor(numericEnd * eased));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setValue(numericEnd);
      }
    };

    requestAnimationFrame(step);
  }, [started, end, duration]);

  const suffix = String(end).replace(/[0-9.]/g, "");
  const display = `${value}${suffix}`;

  return { ref, display, started };
}
