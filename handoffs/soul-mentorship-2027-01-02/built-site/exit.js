"use strict";
(() => {
  const STORE = "auh_open_process_082";
  const STORE_LEGACY = "auh_open_process_082";
  const PENDING = "auh_pending_leads_041";
  const PENDING_LEGACY = "auh_pending_leads_v1";
  const SEEN = "auh_exit_seen_082";
  const SEEN_LEGACY = "auh_exit_seen_041";
  const INTAKE = "auh_intake_041";
  let loadedAt = Date.now();
  if (document.prerendering) document.addEventListener("prerenderingchange", () => { loadedAt = Date.now(); }, { once: true });
  const MAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const JUNK = new Set([
    "asdf", "asdfg", "asdfgh", "qwer", "qwerty", "zxcv", "test", "testing", "fake", "spam",
    "temp", "trash", "none", "null", "foo", "bar", "baz", "abc", "abcd", "xyz",
    "aaa", "aaaa", "bbb", "xxx", "yyy", "zzz", "invalid", "local", "localhost",
    "mailinator", "yopmail", "tempmail", "guerrillamail", "throwaway", "noreply",
  ]);
  const DISP_DOMAINS = new Set([
    "mailinator.com", "guerrillamail.com", "guerrillamailblock.com", "tempmail.com", "10minutemail.com",
    "throwaway.email", "yopmail.com", "sharklasers.com", "trashmail.com", "fakeinbox.com",
    "dispostable.com", "temp-mail.org", "temp-mail.io", "getnada.com", "maildrop.cc", "mohmal.com",
    "mintemail.com", "tempail.com", "emailondeck.com", "discard.email", "burnermail.io",
    "grr.la", "mail.tm", "mailnesia.com", "yopmail.fr", "10minutemail.net",
  ]);
  const cleanPaste = s => String(s || "").replace(/[\u200B-\u200D\uFEFF\u00AD]/g, "").replace(/\u00A0/g, " ").trim();
  const markBad = (el, id) => { if (!el) return; el.setAttribute("aria-invalid", "true"); if (id) el.setAttribute("aria-describedby", id); };
  const clearBad = el => { el?.removeAttribute("aria-invalid"); el?.removeAttribute("aria-describedby"); };
  const isDisposable = e => DISP_DOMAINS.has(cleanPaste(e).split("@")[1]?.toLowerCase() || "");
  const letterCount = s => (String(s || "").match(/[A-Za-z\u00C0-\u024F]/g) || []).length;
  const isValidEmail = raw => {
    const e = cleanPaste(raw);
    if (!e || /\s/.test(e) || e.includes("..") || !MAIL_RE.test(e)) return false;
    const [local, domain] = e.split("@"), parts = domain.split(".");
    if (!local || local.startsWith(".") || local.endsWith(".") || domain.startsWith(".") || domain.endsWith(".")) return false;
    if (parts.length < 2 || parts.some(p => !p || p.startsWith("-") || p.endsWith("-"))) return false;
    const tld = parts[parts.length - 1].toLowerCase(), sld = parts[parts.length - 2].toLowerCase(), lowLocal = local.toLowerCase();
    if (!/^[a-z]{2,24}$/.test(tld) || !/[a-z]/.test(lowLocal) || !/[a-z]/.test(sld)) return false;
    if (sld.length < 2 || (lowLocal.length < 2 && sld.length < 3)) return false;
    if (JUNK.has(tld) || JUNK.has(sld) || JUNK.has(lowLocal) || isDisposable(e)) return false;
    if (/(.)\1{3,}/.test(lowLocal) || /(.)\1{3,}/.test(sld)) return false;
    if (lowLocal === sld && lowLocal.length <= 2) return false;
    return true;
  };
  const isValidRole = raw => {
    const s = cleanPaste(raw), low = s.toLowerCase();
    return s.length >= 2 && letterCount(s) >= 2 && !JUNK.has(low) && !/(.)\1{3,}/.test(low);
  };
  const MAX_ATTEMPTS = 3;
  const RETRY_DELAYS = [15000, 60000, 300000];
  const PENDING_TTL = 86400000;
  const dedupKey = entry => `${entry?.source || "exit_intent"}|${String(entry?.email || "").trim().toLowerCase()}|${String(entry?.slot_utc || "").trim()}`;
  const readPending = () => {
    try {
      const prev = JSON.parse(localStorage.getItem(PENDING) || localStorage.getItem(PENDING_LEGACY) || "[]");
      const now = Date.now();
      return (Array.isArray(prev) ? prev : []).filter(e => {
        if (!e || typeof e !== "object") return false;
        const t = Date.parse(e.saved_at || "");
        if (Number.isFinite(t) && now - t > PENDING_TTL) return false;
        return (Number(e.attempts) || 0) < MAX_ATTEMPTS;
      });
    } catch { return []; }
  };
  const writePending = list => {
    try {
      localStorage.removeItem(PENDING_LEGACY);
      if (list.length) localStorage.setItem(PENDING, JSON.stringify(list.slice(-10)));
      else localStorage.removeItem(PENDING);
    } catch {}
  };
  const queueLead = entry => {
    const id = entry.dedup_id || dedupKey(entry);
    const _qid = entry._qid || `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const nextEntry = { ...entry, _qid, dedup_id: id, attempts: Number(entry.attempts) || 0, next_retry_at: Number(entry.next_retry_at) || (Date.now() + RETRY_DELAYS[0]), saved_at: new Date().toISOString() };
    const list = readPending().filter(item => (item.dedup_id || dedupKey(item)) !== id);
    list.push(nextEntry);
    writePending(list);
    return _qid;
  };
  const removeQueued = qid => {
    writePending(readPending().filter(item => item._qid !== qid));
  };
  window.__auh = { cleanPaste, markBad, clearBad, isValidEmail, isValidRole, isDisposable, letterCount, JUNK, DISP_DOMAINS, queueLead, removeQueued };

  const doc = document, root = doc.documentElement;
  const dialog = doc.getElementById("auh-exit-dialog");
  const form = doc.getElementById("auh-exit-form");
  const submitBtn = doc.getElementById("exit-submit");
  const errEl = doc.getElementById("exit-err");
  const cfgEl = doc.getElementById("auh-exit-cfg");
  if (!dialog || !form || !submitBtn) return;
  let cfg = {};
  try { cfg = cfgEl ? JSON.parse(cfgEl.textContent || "{}") : {}; } catch {}

  const hasSeenCookie = () => /(?:^|;\s*)auh_op_seen=1(?:;|$)/.test(doc.cookie || "");
  const setSeenCookie = () => { try { const sec = location.protocol === "https:" ? "; Secure" : ""; doc.cookie = `auh_op_seen=1; Max-Age=31536000; Path=/; SameSite=Lax${sec}`; } catch {} };
  const isBleedBriefOpen = () => {
    if (root.dataset.opOpen === "true" || root.dataset.bbOpen === "true" || root.dataset.lmSeen === "true" || hasSeenCookie()) return true;
    try {
      const raw = (localStorage.getItem(STORE) || localStorage.getItem(STORE_LEGACY) || "").trim();
      if (!raw) return false;
      const email = raw.startsWith("{") ? String(JSON.parse(raw)?.email || "").trim() : raw;
      return isValidEmail(email);
    } catch { return false; }
  };
  if (isBleedBriefOpen()) { root.dataset.lmSeen = "true"; setSeenCookie(); }
  let shownMem = false;
  const wasShown = () => {
    if (shownMem) return true;
    try { return sessionStorage.getItem(SEEN) === "1" || sessionStorage.getItem(SEEN_LEGACY) === "1"; } catch { return false; }
  };
  const markShown = () => { shownMem = true; try { sessionStorage.setItem(SEEN, "1"); } catch {} };
  const persistOpen = (email, role) => {
    root.dataset.lmSeen = "true"; setSeenCookie();
    try { localStorage.setItem(STORE, JSON.stringify({ email, role, at: new Date().toISOString() })); } catch {}
  };
  const buildLeadPayload = entry => {
    const endpoint = String(cfg.lead_endpoint || "").trim();
    const accessKey = String(cfg.lead_access_key || "").trim();
    const noEndpoint = !endpoint || /YOUR_|REPLACE_/i.test(endpoint) || location.protocol === "file:";
    const badWeb3 = /web3forms\.com/i.test(endpoint) && (!accessKey || /YOUR_|REPLACE_/i.test(accessKey));
    if (noEndpoint || badWeb3) return null;
    const isWeb3 = /web3forms\.com/i.test(endpoint);
    const headers = { Accept: "application/json" };
    let body;
    if (isWeb3) {
      const fd = new FormData(), src = entry.source || "exit_intent";
      fd.append("access_key", accessKey);
      fd.append("subject", entry.subject || "Desire Magnet Request");
      fd.append("from_name", "Ambessa Saul");
      if (entry.email) fd.append("replyto", entry.email);
      const utm = window.__auhUtm?.() || {};
      const utmRows = [["UTM Source", entry.utm_source || utm.utm_source], ["UTM Campaign", entry.utm_campaign || utm.utm_campaign], ["Landing Page", entry.landing_page || entry.landing || utm.landing]];
      const rows = [["Email", entry.email], ["Book", src === "schedule_call" ? "" : "Desire Magnet"], ["Full name", entry.name], ["WhatsApp", entry.phone], ["What they want", entry.org_context || entry.exact_issue], ["How long they wanted it", entry.org_type], ["Work", entry.role], ["Location", entry.location], ["Monthly income", entry.annual_revenue], ["Daily practice", entry.monthly_leak_cost], ["Investment readiness", entry.readiness], ["Patterns", entry.bottlenecks], ["Real moment", entry.exact_issue], ["Where they found me", entry.first_found], ["Requested time (their timezone)", entry.slot_local], ["Requested time (Nairobi EAT)", entry.slot_eat], ["Audio room link", entry.video_room], ["Source / UTM", entry.source_utm], ...utmRows, ["Referrer", entry.referrer || utm.referrer], ["Submitted At", entry.submitted_at || entry.saved_at]];
      for (const [k, v] of rows) if (v !== undefined && v !== null && String(v).trim() !== "") fd.append(k, String(v).trim());
      body = fd;
    } else {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify({ ...entry, ...(accessKey ? { access_key: accessKey } : {}) });
    }
    return { endpoint, headers, body };
  };
  let flushing = false, retryTimer = 0;
  const scheduleFlush = list => {
    clearTimeout(retryTimer); retryTimer = 0;
    if (doc.hidden || !list.length) return;
    const soonest = list.reduce((m, it) => Math.min(m, Number(it.next_retry_at) || 0), Infinity);
    if (Number.isFinite(soonest)) retryTimer = setTimeout(() => flushPending(false), Math.max(0, soonest - Date.now()));
  };
  const flushPending = (force = false) => {
    if (flushing || navigator.onLine === false) return;
    const list = readPending();
    if (!list.length || !buildLeadPayload(list[0])) {
      writePending(list);
      return;
    }
    const now = Date.now();
    const due = force ? list : list.filter(e => (Number(e.next_retry_at) || 0) <= now);
    if (!due.length) { scheduleFlush(list); return; }
    flushing = true;
    const results = new Map();
    const jobs = due.map(entry => {
      const id = entry.dedup_id || dedupKey(entry);
      const req = buildLeadPayload(entry);
      if (!req) { results.set(id, { ok: false, drop: true }); return Promise.resolve(); }
      const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 8000);
      return fetch(req.endpoint, { method: "POST", headers: req.headers, body: req.body, keepalive: true, signal: ctrl.signal })
        .then(res => res.json().catch(() => null).then(data => {
          results.set(id, { ok: Boolean(res.ok && data?.success !== false), attempts: (Number(entry.attempts) || 0) + 1 });
        }))
        .catch(() => { results.set(id, { ok: false, attempts: (Number(entry.attempts) || 0) + 1 }); })
        .finally(() => clearTimeout(timer));
    });
    Promise.allSettled(jobs).then(() => {
      const next = [];
      for (const item of readPending()) {
        const id = item.dedup_id || dedupKey(item);
        const r = results.get(id);
        if (!r) { next.push(item); continue; }
        if (r.ok || r.drop || r.attempts >= MAX_ATTEMPTS) continue;
        const delay = RETRY_DELAYS[Math.min(r.attempts, RETRY_DELAYS.length - 1)];
        next.push({ ...item, dedup_id: id, attempts: r.attempts, next_retry_at: Date.now() + delay });
      }
      writePending(next);
      scheduleFlush(next);
    }).finally(() => { flushing = false; });
  };
  const isExcludedPage = () => /(?:^|\/)(?:schedule|meet|privacy|404)(?:\.html)?$/i.test(location.pathname);
  const isFieldFocused = () => {
    const ae = doc.activeElement;
    return !!(ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName));
  };
  const captureIntake = () => null;

  const syncSubmit = () => {
    const ok = isValidEmail(form.elements.email?.value || "");
    submitBtn.disabled = false;
    submitBtn.dataset.ready = String(ok);
    submitBtn.removeAttribute("aria-disabled");
  };

  let lastFocus = null;
  const restoreFocus = () => {
    if (lastFocus && doc.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  };
  const closeExit = () => {
    if (dialog.open) dialog.close();
    else { dialog.removeAttribute("open"); restoreFocus(); }
  };

  const isCoarse = matchMedia("(pointer: coarse)").matches;
  const openExit = (minMs = 3000) => {
    if (isExcludedPage() || isBleedBriefOpen() || wasShown() || doc.querySelector("dialog[open]")) return;
    if (Date.now() - loadedAt < minMs) return;
    if (isFieldFocused()) return;
    lastFocus = doc.activeElement instanceof HTMLElement ? doc.activeElement : null;
    markShown();
    if (errEl) errEl.textContent = "";
    clearBad(form.elements.email);
    syncSubmit();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    if (!isCoarse) form.elements.email?.focus();
  };

  const sendLead = (email, role, intake) => {
    const subject = `[Desire Magnet] ${email}`;
    const submittedAt = new Date().toISOString();
    const entry = { source: "exit_intent", email, company_role: role, intake: intake || null, subject, url: location.href, submitted_at: submittedAt };
    const qid = queueLead(entry);
    const req = buildLeadPayload(entry);
    if (!req) return { local: true, done: Promise.resolve() };
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 10000);
    const done = fetch(req.endpoint, { method: "POST", headers: req.headers, body: req.body, keepalive: true, signal: ctrl.signal })
      .then(res => res.json().catch(() => null).then(data => { if (res.ok && data?.success !== false) removeQueued(qid); }))
      .catch(() => {})
      .finally(() => clearTimeout(timer));
    return { local: false, done };
  };

  addEventListener("online", () => flushPending(true));
  addEventListener("pagehide", () => { clearTimeout(retryTimer); flushPending(false); });
  doc.addEventListener("visibilitychange", () => { if (doc.hidden) clearTimeout(retryTimer); else flushPending(false); });
  addEventListener("storage", e => {
    if ((e.key !== STORE && e.key !== STORE_LEGACY) || !e.newValue || !isBleedBriefOpen()) return;
    root.dataset.lmSeen = "true"; setSeenCookie(); markShown();
    if (dialog.open) closeExit();
  });
  setTimeout(() => flushPending(false), 1500);
  let inFlight = false;
  syncSubmit();
  for (const input of [form.elements.email]) {
    input?.addEventListener("input", () => { clearBad(input); if (errEl) errEl.textContent = ""; syncSubmit(); });
    input?.addEventListener("change", () => { clearBad(input); syncSubmit(); });
  }
  for (const btn of dialog.querySelectorAll("[data-exit-close]")) btn.addEventListener("click", closeExit);
  dialog.addEventListener("close", restoreFocus);
  dialog.addEventListener("click", e => { if (e.target === dialog && !("closedBy" in dialog)) closeExit(); });
  dialog.addEventListener("cancel", e => { e.stopPropagation(); });

  if (!isCoarse) {
    doc.addEventListener("mouseout", e => {
      if (!e.relatedTarget && e.clientY <= 12) openExit();
    });
    doc.documentElement.addEventListener("mouseleave", e => {
      if (e.clientY <= 12) openExit();
    });
  }

    form.addEventListener("submit", e => {
    e.preventDefault();
    if (inFlight || form.elements.botcheck?.checked) return;
    const email = cleanPaste(form.elements.email?.value || "");
    if (!isValidEmail(email)) {
      if (errEl) errEl.textContent = cfg.bad_email || "Check that email address.";
      markBad(form.elements.email, "exit-err");
      form.elements.email?.focus();
      syncSubmit();
      return;
    }
    clearBad(form.elements.email);
    inFlight = true;
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-disabled", "true");
    if (errEl) errEl.textContent = "";
    persistOpen(email, "");
    window.__auhTrack?.("open_process_download", { opened: true });
    markShown();
    const delivery = sendLead(email, "", null);
    closeExit();
    if (/(?:^|\/)process(?:\.html)?$/i.test(location.pathname)) {
      root.dataset.opOpen = "true";
      dispatchEvent(new CustomEvent("auh:open-process-unlocked", { detail: { email, role: "", local: delivery.local } }));
      Promise.race([delivery.done, new Promise(r => setTimeout(r, 800))]).finally(() => { inFlight = false; syncSubmit(); });
    } else {
      const base = String(cfg.process_href || "process").split("?")[0];
      const target = base + "?dl=1";
      Promise.race([delivery.done, new Promise(r => setTimeout(r, 700))]).finally(() => {
        inFlight = false;
        location.href = target;
      });
    }
  });
})();
