"use client";

import { useRef, useEffect, useState } from "react";

interface AnimatedNumberProps {
  value: string;
  className?: string;
}

export default function AnimatedNumber({ value, className }: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value || "");
  const rafRef = useRef<number>(0);
  const fromRef = useRef(0);
  const toRef = useRef(0);

  useEffect(() => {
    const num = parseFloat(value);
    if (isNaN(num) || value === "") {
      setDisplay(value || "");
      return;
    }
    fromRef.current = parseFloat(display || "0");
    if (isNaN(fromRef.current)) fromRef.current = 0;
    toRef.current = num;

    const dur = 300;
    let start: number | null = null;

    function animate(ts: number) {
      if (!start) start = ts;
      const elapsed = ts - start;
      const p = Math.min(elapsed / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = fromRef.current + (toRef.current - fromRef.current) * eased;
      setDisplay(current.toFixed(4).replace(/\.?0+$/, ""));
      if (p < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    }

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);

  return <span className={className}>{display}</span>;
}
