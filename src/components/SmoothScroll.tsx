"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Rolagem suave (Lenis). Não liga com prefers-reduced-motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // offset = scroll-padding-top (6rem) para âncoras não ficarem sob o cabeçalho fixo
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true, anchors: { offset: -96 } });
    return () => lenis.destroy();
  }, []);
  return null;
}
