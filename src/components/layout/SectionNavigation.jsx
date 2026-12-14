"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Pin spacers and reveal animations can move an anchor after Next's initial jump.
export default function SectionNavigation() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelArrival = () => {};

    function arrive() {
      cancelArrival();
      if (!window.location.hash) return;
      let id;
      try { id = decodeURIComponent(window.location.hash.slice(1)); }
      catch { return; }

      let stopped = false;
      let refreshTimer;
      const timers = [];
      const inputEvents = ["wheel", "touchstart", "pointerdown", "keydown"];

      function align() {
        if (stopped) return;
        const target = document.getElementById(id);
        if (!target) return;
        const details = target.closest("details");
        if (details) details.open = true;
        const header = document.querySelector("body > header")?.getBoundingClientRect().height || 0;
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        const offset = Math.max(header + 16, margin);
        const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
        if (Math.abs(window.scrollY - top) > 2) window.scrollTo({ top, behavior: "instant" });
      }

      function afterRefresh() {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(align, 80);
      }

      function stop() {
        stopped = true;
        timers.forEach(clearTimeout);
        clearTimeout(refreshTimer);
        ScrollTrigger.removeEventListener("refresh", afterRefresh);
        inputEvents.forEach(name => window.removeEventListener(name, stop));
      }

      // Retry only during arrival; user input immediately gives scroll control back.
      [0, 160, 450, 1000, 1600].forEach(delay => timers.push(setTimeout(align, delay)));
      document.fonts.ready.then(() => { if (!stopped) align(); });
      ScrollTrigger.addEventListener("refresh", afterRefresh);
      inputEvents.forEach(name => window.addEventListener(name, stop, { passive: true }));
      timers.push(setTimeout(stop, 2000));
      cancelArrival = stop;
    }

    arrive();
    window.addEventListener("hashchange", arrive);
    return () => {
      cancelArrival();
      window.removeEventListener("hashchange", arrive);
    };
  }, [pathname]);

  return null;
}
