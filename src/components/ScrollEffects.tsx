"use client";

import { useEffect } from "react";

// One mechanism for every scroll effect on the page:
// - one IntersectionObserver tracks which sections are on screen (and marks the
//   off-screen ones with data-offscreen, which pauses the skills rows);
// - one passive scroll listener, throttled to one update per animation frame, sets
//   --h1 / --h2 on the visible sections only: as a section crosses the screen, h1
//   goes 190 -> 280 and h2 220 -> 330. Hues are rounded so styles only change when
//   a whole degree changes.
// - the same pass underlines the nav link of the section nearest the top.
export default function ScrollEffects() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
    const visible = new Set<HTMLElement>();
    const last = new WeakMap<HTMLElement, number>();
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of visible) {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const h1 = Math.round(190 + 90 * p);
        if (last.get(el) === h1) continue;
        last.set(el, h1);
        el.style.setProperty("--h1", String(h1));
        el.style.setProperty("--h2", String(Math.round(220 + 110 * p)));
      }
      // Current section: the last one whose top has passed a third of the screen.
      let current = "";
      for (const el of sections) if (el.getBoundingClientRect().top < vh / 3) current = el.id;
      for (const a of navLinks) {
        if (a.hash === `#${current}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) {
          visible.add(el);
          el.removeAttribute("data-offscreen");
        } else {
          visible.delete(el);
          el.setAttribute("data-offscreen", "");
        }
      }
      schedule();
    });
    sections.forEach((s) => io.observe(s));

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
