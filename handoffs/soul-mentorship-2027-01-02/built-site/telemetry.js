"use strict";
(() => {
  const UTM_KEY = "auh_utm_041";
  const qp = new URLSearchParams(location.search), seenDepth = new Set();
  const clip = (v, n) => String(v || "").trim().slice(0, n);
  const SAFE_QS = new Set(["from", "leak", "rev", "band", "stop"]);
  const DROP_QS = new Set(["fbclid", "gclid", "msclkid", "mc_eid", "email", "name", "phone", "token", "access_token", "auth", "key"]);
  const PII_KEY = /^(?:email|mail|name|full_?name|phone|tel|whatsapp|mobile|token|access_token|auth|secret|password|ssn|address|ip)$/i;
  const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
  const scrubSearch = raw => {
    if (!raw) return "";
    const out = new URLSearchParams();
    for (const [k, v] of new URLSearchParams(raw)) {
      const low = k.toLowerCase();
      if (DROP_QS.has(low)) continue;
      if (low.startsWith("utm_") || SAFE_QS.has(low)) {
        const clean = clip(v, 64);
        if (clean && !EMAIL_RE.test(clean)) out.set(low, clean);
      }
    }
    const s = out.toString();
    return s ? `?${s}` : "";
  };
  const scrubLanding = u => { const [p, q = ""] = String(u || "").split("?"); return clip((p || "/") + scrubSearch(q), 160); };
  const scrubVal = v => { const s = clip(v, 64); return EMAIL_RE.test(s) ? "" : s; };
  const ref = clip((document.referrer || "").replace(/^https?:\/\//, "").split(/[?#]/)[0], 120);
  const landing = scrubLanding((location.pathname || "/") + (location.search || ""));
  let stored = {};
  const readUtm = () => {
    try { const raw = JSON.parse(sessionStorage.getItem(UTM_KEY) || "null"); if (raw && typeof raw === "object") stored = raw; } catch {}
  };
  const syncUtm = persist => {
    readUtm();
    const freshSrc = scrubVal(qp.get("utm_source"));
    if (freshSrc || !stored.landing) {
      stored = freshSrc
        ? { utm_source: freshSrc, utm_medium: scrubVal(qp.get("utm_medium")), utm_campaign: scrubVal(qp.get("utm_campaign")), referrer: stored.referrer || ref, landing: scrubLanding(stored.landing || landing) }
        : { utm_source: scrubVal(stored.utm_source), utm_medium: scrubVal(stored.utm_medium || qp.get("utm_medium")), utm_campaign: scrubVal(stored.utm_campaign || qp.get("utm_campaign")), referrer: stored.referrer || ref, landing: scrubLanding(stored.landing || landing) };
      if (persist) { try { sessionStorage.setItem(UTM_KEY, JSON.stringify(stored)); } catch {} }
    }
  };
  syncUtm(!document.prerendering);
  window.__auhUtm = () => ({ ...stored });
  window.__auhActivationStart = () => performance.getEntriesByType("navigation")[0]?.activationStart || 0;
  const buf = (window.__auhEvents = Array.isArray(window.__auhEvents) ? window.__auhEvents : []);
  const send = (ev, extra = {}) => {
    try {
      const safe = {};
      if (extra && typeof extra === "object") {
        for (const [k, v] of Object.entries(extra)) {
          if (PII_KEY.test(k)) continue;
          if (typeof v === "string" && EMAIL_RE.test(v)) continue;
          safe[k] = v;
        }
      }
      const data = { ev, path: location.pathname || "/", vw: innerWidth, vh: innerHeight, t: Date.now(), ...safe };
      if (stored.utm_source) data.utm_source = clip(stored.utm_source, 64);
      if (stored.utm_medium) data.utm_medium = clip(stored.utm_medium, 64);
      if (stored.utm_campaign) data.utm_campaign = clip(stored.utm_campaign, 64);
      buf.push(data);
      if (buf.length > 100) buf.shift();
      if (window.__auhTelemetry === true && location.protocol !== "file:" && navigator.sendBeacon) {
        navigator.sendBeacon("/api/t", new Blob([JSON.stringify(data)], { type: "text/plain" }));
      }
    } catch {}
  };
  window.__auhTrack = send;
  const fireView = () => { syncUtm(true); send("page_view", ref ? { ref } : {}); };
  if (document.prerendering) document.addEventListener("prerenderingchange", fireView, { once: true });
  else fireView();
  let raf = 0;
  const checkDepth = () => {
    raf = 0;
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    if (maxScroll < 40) return;
    const pct = Math.min(100, Math.round((scrollY / maxScroll) * 100));
    for (const d of [25, 50, 75, 100]) {
      if (pct >= d && !seenDepth.has(d)) { seenDepth.add(d); send("scroll_depth", { depth: d }); }
    }
  };
  addEventListener("scroll", () => { if (!raf && seenDepth.size < 4) raf = requestAnimationFrame(checkDepth); }, { passive: true });
  document.addEventListener("click", e => {
    const el = e.target?.closest?.("a[href], button[data-track]");
    if (!el) return;
    const label = (el.dataset.track || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 64);
    const rawTarget = String(el.getAttribute("href") || "").split("?")[0];
    const target = /^(?:blob:|data:|https?:\/\/(?:meet\.livekit\.io\/rooms\/|calendar\.google\.com\/))/i.test(rawTarget) ? rawTarget.split("/").slice(0, 3).join("/").slice(0, 40) : rawTarget.slice(0, 80);
    if (label) send("cta_click", { label, target });
  }, { passive: true });
})();
