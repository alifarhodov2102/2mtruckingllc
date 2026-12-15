"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/site";

function Counter({ value, suffix, animated }: { value: number; suffix: string; animated: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(value);

  useEffect(() => {
    if (!inView || !animated || reduce) return;
    const c = animate(0, value, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, animated, reduce, value]);

  return <span ref={ref}>{n}{suffix}</span>;
}

export function Stats() {
  return (
    <section aria-label="2M Trucking in numbers" className="bg-accent text-white">
      <div className="container-x grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={[
              "px-3 py-6 text-center md:py-9",
              i % 2 === 0 ? "border-r border-white/25 md:border-r-0" : "",
              i < 2 ? "border-b border-white/25 md:border-b-0" : "",
              i > 0 ? "md:border-l md:border-white/25" : "",
            ].join(" ")}
          >
            <span className="block font-head text-[clamp(2.2rem,5vw,3.4rem)] leading-none font-extrabold">
              <Counter value={s.value} suffix={s.suffix} animated={!("static" in s && s.static)} />
            </span>
            <span className="mt-1.5 block text-[0.98rem] font-medium opacity-90">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
