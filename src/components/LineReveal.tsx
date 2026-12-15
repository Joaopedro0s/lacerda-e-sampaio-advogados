"use client";

import { useEffect, useRef } from "react";

/** Título que sobe por linha atrás de uma máscara. As linhas são descobertas pelo offsetTop de cada palavra. */
export function LineReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let line = -1;
    let top = -Infinity;
    el.querySelectorAll<HTMLElement>(".line-mask").forEach((mask) => {
      if (mask.offsetTop > top + 2) {
        line++;
        top = mask.offsetTop;
      }
      mask.style.setProperty("--line", String(line));
    });
    el.classList.add("is-ready");
  }, []);

  const words = text.split(" ");
  return (
    <h1 ref={ref} aria-label={text} className={`line-reveal ${className}`}>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="line-mask">
            <span className="line-word">{word}</span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </h1>
  );
}
