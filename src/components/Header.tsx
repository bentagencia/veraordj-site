"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, LINKS } from "@/content/site";
import { RdjMark } from "./brand/Marks";

// O header lê a seção que está atrás dele: sobre seções marcadas com data-theme="dark"
// o texto fica creme; no restante, grena sobre creme translúcido.
export default function Header() {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const probe = 36;
      const darkEls = document.querySelectorAll<HTMLElement>("[data-theme='dark']");
      let isDark = false;
      darkEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) isDark = true;
      });
      setDark(isDark);
      setSolid(window.scrollY > 40 && !isDark);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const t = window.setTimeout(check, 300);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(t);
    };
  }, [pathname]);

  return (
    <>
      <header className={`header ${dark && !open ? "header--dark" : ""} ${solid && !open ? "header--solid" : ""}`}>
        <Link href="/" className="header__logo" aria-label="RdJ, página inicial">
          <RdjMark className="header__mark" />
        </Link>

        <nav className="header__nav" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`header__link ${pathname.startsWith(item.href) ? "is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <a href={LINKS.zig} target="_blank" rel="noopener" className="btn btn--sun btn--sm header__cta">
            Passaportes & Tickets
          </a>
          <button
            className={`header__burger ${open ? "is-open" : ""}`}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`menu ${open ? "menu--open" : ""}`} aria-hidden={!open}>
        <nav className="menu__nav" aria-label="Menu">
          {NAV.map((item, i) => (
            <Link key={item.href} href={item.href} className="menu__link" style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : "0s" }} tabIndex={open ? 0 : -1}>
              <span className="menu__n">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="menu__foot">
          <p className="menu__sign">Do sol em diante.</p>
          <a href={LINKS.zig} target="_blank" rel="noopener" className="btn btn--sun" tabIndex={open ? 0 : -1}>
            Passaportes & Tickets
          </a>
        </div>
      </div>
    </>
  );
}
