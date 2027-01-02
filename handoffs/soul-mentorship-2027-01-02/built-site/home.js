"use strict";
(() => {
  if (!location.hash) {
    try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch {}
    const navType = performance.getEntriesByType?.("navigation")?.[0]?.type;
    if (navType !== "back_forward") {
      window.scrollTo(0, 0);
      addEventListener("pageshow", e => { if (!e.persisted && !location.hash) window.scrollTo(0, 0); }, { passive: true });
    }
  }
  for (const link of document.querySelectorAll('a[href^="proof"]')) {
    link.addEventListener("click", () => {
      try { sessionStorage.setItem("auh_from_home", "1"); } catch {}
    });
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Target-specific intent prefetch (never steals cold-load mobile bandwidth)
  const lowBandwidth = () => !!(navigator.connection?.saveData || /^(slow-2g|2g)$/.test(navigator.connection?.effectiveType || ""));
  const warmed = new Set();
  const warmUrl = url => {
    if (warmed.has(url)) return;
    warmed.add(url);
    try { fetch(url, { priority: "low", credentials: "same-origin" }).catch(() => {}); } catch {}
  };
  const ver = (document.getElementById("light")?.dataset.wasm || "").split("?v=")[1] || "070";
  const hasSpecRules = !!(window.HTMLScriptElement?.supports?.("speculationrules"));
  const warmForHref = href => {
    if (!href || lowBandwidth()) return;
    if (href.includes("proof")) {
      warmUrl(`meet.wasm.gz?v=${ver}`);
      warmUrl(`proof.js?v=${ver}`);
    } else if (href.includes("schedule")) {
      warmUrl(`meet.wasm.gz?v=${ver}`);
      warmUrl(`meet.js?v=${ver}`);
    } else if (href.includes("process") && !hasSpecRules) {
      warmUrl(`process.js?v=${ver}`);
      warmUrl(`process.css?v=${ver}`);
    }
  };
  for (const link of document.querySelectorAll('a[href*="proof"], a[href*="schedule"], a[href*="process"]')) {
    const onIntent = () => warmForHref(link.getAttribute("href") || "");
    link.addEventListener("pointerenter", onIntent, { once: true, passive: true });
    link.addEventListener("focus", onIntent, { once: true, passive: true });
    link.addEventListener("touchstart", onIntent, { once: true, passive: true });
  }

  // Fluid Zara-settle scroll choreography + progressive SVG wire draw-in on below-the-fold beats
  if (!reduced && "IntersectionObserver" in window) {
    const prepWires = el => {
      let i = 0;
      for (const node of el.querySelectorAll("svg path, svg line")) {
        if (node.getAttribute("stroke-dasharray") || node.closest("g[stroke-dasharray]")) continue;
        if (node.getAttribute("stroke") === "none") continue;
        try {
          const len = node.getTotalLength();
          if (!Number.isFinite(len) || len < 28) continue;
          node.style.strokeDasharray = `${len}`;
          node.style.strokeDashoffset = `${len}`;
          node.style.setProperty("--wd", `${Math.min(i * 42, 420)}ms`);
          node.classList.add("draw-wire");
          i += 1;
        } catch {}
      }
    };
    const targets = Array.from(document.querySelectorAll(
      "#home-proof .funnel-head, #home-proof .why-grid, #home-machine .funnel-head, #home-machine .machine-arch, #home-decay .funnel-head, #home-decay .decay-arch, #home-decay .custody-strip, #home-faq .faq-list, #home-trust .close-grid"
    ));
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const below = targets.filter(el => el.getBoundingClientRect().top > vh * 0.96);
    if (below.length) {
      const io = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }, { threshold: 0.1, rootMargin: "0px 0px -32px 0px" });
      for (const el of below) {
        if (el.matches(".why-grid, .machine-arch, .decay-arch")) prepWires(el);
        el.classList.add("reveal-ready");
        io.observe(el);
      }
    }
  }
})();
