"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Layer is this much larger than the viewport so translate can reveal all edges. */
const OVERSCALE = 1.2;

export function FullBleedBackground() {
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const apply = () => {
      rafRef.current = null;
      const p = pendingRef.current;
      if (!p) return;
      pendingRef.current = null;

      const w = window.innerWidth;
      const h = window.innerHeight;
      // Slack from overscale: (OVERSCALE - 1) / 2 of each axis, in px
      const maxPanX = (w * (OVERSCALE - 1)) / 2;
      const maxPanY = (h * (OVERSCALE - 1)) / 2;
      // Cursor left → shift layer right (positive tx); cursor up → shift down (positive ty)
      const tx = (0.5 - p.x) * 2 * maxPanX;
      const ty = (0.5 - p.y) * 2 * maxPanY;
      setPan({ x: tx, y: ty });
    };

    const onPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pendingRef.current = {
        x: e.clientX / w,
        y: e.clientY / h,
      };
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(apply);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const overscalePct = OVERSCALE * 100;
  const offsetPct = ((1 - OVERSCALE) / 2) * 100;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 min-h-dvh w-full">
      <div className="relative h-full min-h-dvh w-full overflow-hidden">
        <div
          className="absolute will-change-transform"
          style={{
            width: `${overscalePct}%`,
            height: `${overscalePct}%`,
            left: `${offsetPct}%`,
            top: `${offsetPct}%`,
            transform: `translate(${pan.x}px, ${pan.y}px)`,
          }}
        >
          <div className="relative h-full w-full">
            <Image
              src="/bg2.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-50"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
