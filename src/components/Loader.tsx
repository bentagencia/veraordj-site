"use client";

import { useEffect, useState } from "react";
import { RdjMark } from "./brand/Marks";

// Abertura curta (1,6s) só na primeira visita da sessão.
export default function Loader() {
  const [state, setState] = useState<"on" | "out" | "off">("on");

  useEffect(() => {
    const seen = sessionStorage.getItem("rdj-intro");
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("off");
      return;
    }
    sessionStorage.setItem("rdj-intro", "1");
    document.documentElement.classList.add("is-loading");
    const t1 = window.setTimeout(() => setState("out"), 1700);
    const t2 = window.setTimeout(() => {
      setState("off");
      document.documentElement.classList.remove("is-loading");
    }, 2600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.documentElement.classList.remove("is-loading");
    };
  }, []);

  if (state === "off") return null;

  return (
    <div className={`loader ${state === "out" ? "loader--out" : ""}`} aria-hidden="true">
      <div className="loader__inner">
        <RdjMark className="loader__mark" />
        <p className="loader__sign">
          <span>do</span>
          <span>( sol )</span>
          <span>em</span>
          <span><em>diante.</em></span>
        </p>
      </div>
    </div>
  );
}
