"use client";

import { useEffect, useRef, type ElementType } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** palavras (índices) em itálico, como nas peças da campanha */
  italic?: number[];
  start?: string;
  end?: string;
};

// Texto que ganha cor palavra por palavra conforme o scroll (mecânica da referência).
export default function RevealText({ text, as: Tag = "p", className = "", italic = [], start = "top 85%", end = "bottom 45%" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".rw"),
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start, end, scrub: 0.6 },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [start, end]);

  return (
    <Tag ref={ref} className={`reveal-text ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="rw" aria-hidden="true">
          {italic.includes(i) ? <em>{w}</em> : w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
