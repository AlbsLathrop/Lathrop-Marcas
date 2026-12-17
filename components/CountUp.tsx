'use client';

import { useEffect, useRef, useState } from 'react';

// Contador animado. Solo para cifras verificadas.
// El valor inicial (y el del HTML del servidor) es siempre el final: sin JavaScript, o con
// prefers-reduced-motion, se ve el número final. El conteo corre solo en el cliente, al entrar en
// pantalla, y parte desde un valor cercano (no desde 0).
export default function CountUp({
  to,
  from = Math.round(to * 0.8),
  durationMs = 1100,
}: {
  to: number;
  from?: number;
  durationMs?: number;
}) {
  const [value, setValue] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / durationMs);
          setValue(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, from, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
