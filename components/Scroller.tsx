"use client";
import { useRef, type ReactNode } from "react";

export default function Scroller({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (dir: number) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth, behavior: "smooth" });
  return (
    <div>
      <div className={`scroller ${className}`} ref={ref}>{children}</div>
      <div className="arrows">
        <button aria-label="Previous" onClick={() => move(-1)}>←</button>
        <button aria-label="Next" onClick={() => move(1)}>→</button>
      </div>
    </div>
  );
}
