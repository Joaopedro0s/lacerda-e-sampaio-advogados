"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Rolagem suave (Lenis). Não liga com prefers-reduced-motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // âncoras ficam com o salto nativo: respeita scroll-padding-top e leva o foco (link "Pular para o conteúdo")
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
