"use strict";
(() => {
  const STORE = "auh_open_process_082";
  const doc = document, root = doc.documentElement;
  const $ = id => doc.getElementById(id);
  const form = $("proc-email-form"), ready = $("proc-ready-panel");
  if (!form || !ready) return;
  const json = id => { try { return JSON.parse($(id)?.textContent || "{}"); } catch { return {}; } };
  const cfg = json("proc-cfg"), lead = json("auh-exit-cfg");
  const A = window.__auh || {};
  const clean = A.cleanPaste || (s => String(s || "").trim());
  const okMail = A.isValidEmail || (e => /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(e));
  const okRole = A.isValidRole || (r => String(r || "").trim().length >= 2);
  const markBad = A.markBad || ((el, id) => { el?.setAttribute("aria-invalid", "true"); if (id) el?.setAttribute("aria-describedby", id); });
  const clearBad = A.clearBad || (el => { el?.removeAttribute("aria-invalid"); el?.removeAttribute("aria-describedby"); });
  const err = $("proc-err"), btn = $("proc-submit");
  const dlOpen = $("proc-dl-open"), dlBrief = $("proc-dl-brief");
  const forWho = doc.querySelector('[data-put="open-for"]');
  const emailEl = form.elements.email, roleEl = form.elements.company_role;
  let busy = false;

  const stored = () => {
    try {
      const o = JSON.parse(localStorage.getItem(STORE) || "null");
      return o && okMail(clean(o.email)) ? o : null;
    } catch { return null; }
  };
  const say = msg => { if (err) err.textContent = msg; };
  const showSendError = message => {
    if (!err) return;
    const href = String(lead.x_href || "").trim();
    if (href) {
      const link = doc.createElement("a");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "@Ambessa_Saul on X";
      err.replaceChildren(doc.createTextNode(`${message} `), link, doc.createTextNode("."));
    } else err.textContent = `${message} @Ambessa_Saul on X.`;
  };
  const attach = (a, file) => {
    if (!a || !file) return;
    a.setAttribute("href", file);
    a.setAttribute("download", file);
  };
  const reveal = (email, download) => {
    attach(dlOpen, cfg.open_pdf); if (dlOpen) dlOpen.setAttribute("download", "DesireMagnet.pdf");
    attach(dlBrief, cfg.brief_pdf);
    if (forWho) forWho.textContent = "Download your copy below. Keep it on your phone.";
    root.dataset.opOpen = "true";
    if (download && dlOpen) dlOpen.click();
  };

  const known = stored();
  if (known) reveal(clean(known.email), new URLSearchParams(location.search).get("dl") === "1");
  else delete root.dataset.opOpen;

  const buildRequest = entry => {
    const endpoint = String(lead.lead_endpoint || "").trim();
    const key = String(lead.lead_access_key || "").trim();
    const web3 = /web3forms\.com/i.test(endpoint);
    if (!endpoint || /YOUR_|REPLACE_/i.test(endpoint) || location.protocol === "file:") return null;
    if (web3 && (!key || /YOUR_|REPLACE_/i.test(key))) return null;
    if (!web3) {
      return { endpoint, headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ ...entry, ...(key ? { access_key: key } : {}) }) };
    }
    const utm = window.__auhUtm?.() || {};
    const fd = new FormData();
    fd.append("access_key", key);
    fd.append("subject", entry.subject);
    fd.append("from_name", "Ambessa Saul");
    fd.append("replyto", entry.email);
    const rows = [
      ["Book", "Desire Magnet"], ["Email", entry.email],
      ["UTM Source", utm.utm_source], ["UTM Campaign", utm.utm_campaign], ["Landing Page", utm.landing],
      ["Referring Page", entry.url], ["Submitted At", entry.submitted_at],
    ];
    for (const [k, v] of rows) if (v !== undefined && v !== null && String(v).trim() !== "") fd.append(k, String(v).trim());
    return { endpoint, headers: { Accept: "application/json" }, body: fd };
  };

  const sendFirstParty = (email, role, entry) => {
    if (location.protocol === "file:") return Promise.resolve({ ok: false, local: true, reason: "file" });
    const utm = window.__auhUtm?.() || {};
    const leadApi = new URL("/api/lead", location.origin).href;
    const payload = {
      kind: "process",
      name: "",
      email,
      company: role,
      role,
      scale: "",
      timing: "",
      leak: "",
      slot: "",
      roomUrl: "",
      source_utm: [utm.utm_source, utm.utm_campaign].filter(Boolean).join(" / "),
      subject: entry.subject,
      ts: entry.submitted_at,
    };
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 10000);
    return fetch(leadApi, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
      signal: ctrl.signal,
    })
      .then(res => res.json().catch(() => null).then(data => ({ ok: res.ok && (!data || data.ok !== false), persisted: !!data?.persisted, reason: res.ok ? "ok" : "http" })))
      .catch(err => ({ ok: false, persisted: false, reason: err?.name === "AbortError" ? "timeout" : "network" }))
      .finally(() => clearTimeout(timer));
  };

  const sendWeb3 = entry => {
    const req = buildRequest(entry);
    if (!req) return Promise.resolve({ ok: false, local: true, reason: "no_endpoint" });
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 10000);
    return fetch(req.endpoint, { method: "POST", headers: req.headers, body: req.body, keepalive: true, signal: ctrl.signal })
      .then(res => res.json().catch(() => null).then(data => ({ ok: res.ok && data !== null && data.success !== false, reason: res.ok ? "rejected" : "http" })))
      .catch(err => ({ ok: false, reason: err?.name === "AbortError" ? "timeout" : "network" }))
      .finally(() => clearTimeout(timer));
  };

  const sendLead = async (email, role) => {
    const entry = {
      source: "open_process", email, company_role: role,
      subject: `[Desire Magnet] ${email}`,
      url: location.href, submitted_at: new Date().toISOString(),
    };
    const qid = A.queueLead ? A.queueLead(entry) : null;
    if (location.protocol === "file:") return { ok: false, local: true, reason: "file" };
    const [fpRes, w3Res] = await Promise.allSettled([sendFirstParty(email, role, entry), sendWeb3(entry)]);
    const fp = fpRes.status === "fulfilled" ? fpRes.value : { ok: false, reason: "network" };
    const w3 = w3Res.status === "fulfilled" ? w3Res.value : { ok: false, reason: "network" };
    if (fp.ok || w3.ok) {
      if (qid) A.removeQueued?.(qid);
      const channel = fp.ok && w3.ok ? "dual" : fp.ok ? "first_party" : "web3forms";
      window.__auhTrack?.("lead_submit", { kind: "process", channel });
      return { ok: true, persisted: !!fp.persisted, channel };
    }
    const reason = fp.reason === "timeout" || w3.reason === "timeout" ? "timeout" : "network";
    window.__auhTrack?.("lead_submit_fail", { kind: "process", reason });
    return { ok: false, local: !!(fp.local && w3.local), reason };
  };

  for (const el of [emailEl]) {
    el?.addEventListener("input", () => { clearBad(el); say(""); });
  }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (busy || form.elements.botcheck?.checked) return;
    const email = clean(emailEl?.value || "");
    if (!okMail(email)) {
      say(lead.bad_email || "Check that email address.");
      markBad(emailEl, "proc-err");
      emailEl?.focus();
      return;
    }
    clearBad(emailEl);
    busy = true;
    const origBtn = btn?.textContent || "Get Desire Magnet";
    if (btn) { btn.disabled = true; btn.setAttribute("aria-disabled", "true"); btn.textContent = "Sending..."; }
    say("");
    try { await sendLead(email, ""); } catch (err) {}
    busy = false;
    if (btn) { btn.disabled = false; btn.removeAttribute("aria-disabled"); btn.textContent = origBtn; }
    try { localStorage.setItem(STORE, JSON.stringify({ email, role: "", at: new Date().toISOString() })); } catch (err) {}
    root.dataset.lmSeen = "true";
    window.__auhTrack?.("open_process_download", { opened: true });
    reveal(email, true);
  });

  addEventListener("auh:open-process-unlocked", e => {
    const email = clean(e.detail?.email || stored()?.email || "");
    if (okMail(email)) reveal(email, true);
  });
  addEventListener("storage", e => {
    if (e.key !== STORE) return;
    const o = stored();
    if (o) reveal(clean(o.email), false);
  });

})();
