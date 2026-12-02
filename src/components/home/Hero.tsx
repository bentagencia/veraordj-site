"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RdjMark } from "../brand/Marks";

gsap.registerPlugin(ScrollTrigger);

// Hero cinematográfico preso na tela: o título sobe, as nuvens abrem,
// as folhas de bananeira avançam e a marca RdJ ocupa o céu.
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // entrada
      gsap.from(".hero__title .line > span", { yPercent: 110, duration: 1.3, ease: "expo.out", stagger: 0.1, delay: 0.15 });
      gsap.from(".hero__eyebrow, .hero__sign, .hero__scroll", { opacity: 0, y: 14, duration: 1.1, ease: "power3.out", delay: 0.6, stagger: 0.08 });
      gsap.from(".hero__leaves", { yPercent: 18, duration: 1.8, ease: "expo.out" });

      if (reduce) return;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "+=180%", scrub: 0.8, pin: ".hero__stage", anticipatePin: 1 },
      });

      tl.to(".hero__copy", { yPercent: -40, opacity: 0, duration: 0.35 }, 0)
        .to(".hero__scroll, .hero__sign", { opacity: 0, duration: 0.15 }, 0)
        .to(".hero__clouds--l", { xPercent: -45, yPercent: 10, scale: 1.25, opacity: 0, duration: 0.7 }, 0)
        .to(".hero__clouds--r", { xPercent: 45, yPercent: 10, scale: 1.25, opacity: 0, duration: 0.7 }, 0)
        .to(".hero__leaves--l", { xPercent: 4, yPercent: -30, scale: 1.12, rotate: -5, duration: 1 }, 0)
        .to(".hero__leaves--r", { xPercent: -4, yPercent: -30, scale: 1.12, rotate: 5, duration: 1 }, 0)
        .fromTo(".hero__mark", { scale: 0.55, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45 }, 0.22)
        .fromTo(".hero__tag", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.5)
        .to(".hero__sky", { scale: 1.12, duration: 1 }, 0)
        .to(".hero__mark", { scale: 1.08, duration: 0.33 }, 0.67);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="hero" data-theme="dark">
      <div className="hero__stage">
        <div className="hero__sky" />

        {/* eslint-disable @next/next/no-img-element */}
        <div className="hero__clouds hero__clouds--l"><img src="/media/hero-nuvens.webp" alt="" /></div>
        <div className="hero__clouds hero__clouds--r"><img src="/media/hero-nuvens.webp" alt="" /></div>

        <div className="hero__center">
          <RdjMark className="hero__mark" title="RdJ" />
          <p className="hero__tag">
            Temporada <em>2027</em>
          </p>
        </div>

        <div className="hero__leaves hero__leaves--l"><img src="/media/hero-folhas.webp" alt="" /></div>
        <div className="hero__leaves hero__leaves--r"><img src="/media/hero-folhas.webp" alt="" /></div>
        {/* eslint-enable @next/next/no-img-element */}

        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">Esquenta RdJ 09.01 · Verão RdJ 16.01</p>
          <h1 className="hero__title">
            <span className="line"><span>O melhor verão</span></span>
            <span className="line"><span><em>da sua vida.</em></span></span>
          </h1>
        </div>

        <p className="hero__sign" aria-hidden="true">
          <span>do</span>
          <span>( sol )</span>
          <span>em</span>
          <span><em>diante.</em></span>
        </p>

        <div className="hero__scroll" aria-hidden="true">
          <span>Role</span>
          <i />
        </div>
      </div>
    </section>
  );
}
