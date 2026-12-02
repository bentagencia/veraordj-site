"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Imagem com leve deslocamento interno durante o scroll.
export default function Parallax({
  src,
  alt,
  className = "",
  amount = 12,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  amount?: number;
  priority?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!wrap.current || !img.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img.current,
        { yPercent: -amount / 2 },
        { yPercent: amount / 2, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } }
      );
    });
    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={wrap} className={`parallax ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} src={src} alt={alt} loading={priority ? "eager" : "lazy"} style={{ height: `${100 + amount}%`, top: `-${amount / 2}%` }} />
    </div>
  );
}
