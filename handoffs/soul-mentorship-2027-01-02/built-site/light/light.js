"use strict";
(async () => {
  const doc = document, all = q => doc.querySelectorAll(q), sky = doc.getElementById("light"), now = () => performance.now();
  if (!sky) return;
  const lowBandwidth = () => !!(navigator.connection?.saveData || /^(slow-2g|2g)$/.test(navigator.connection?.effectiveType || ""));
  if (lowBandwidth()) { doc.documentElement.classList.add("plain"); doc.documentElement.classList.remove("before"); return; }
  const calmMq = matchMedia("(prefers-reduced-motion: reduce)");
  let calm = calmMq.matches;
  let seen = false; try { sessionStorage.lit = 1; } catch {}
  const box = () => {
    const r = sky.getBoundingClientRect();
    return [Math.max(1, Math.round(r.width || sky.clientWidth || innerWidth)), Math.max(1, Math.round(r.height || sky.clientHeight || innerHeight))];
  };
  const dprCap = () => (matchMedia("(pointer: coarse)").matches || navigator.connection?.saveData) ? 1.5 : 2;
  const getDpr = () => Math.min(devicePixelRatio || 1, dprCap());
  let rust, gl, slots, glProg = null, pendingProg = null, kpcExt = null, glTex = [], on = -1, awake = false, busy = false, gone = false, later = [], lastW = 0, lastH = 0, wasmMod = null;
  let rafId = 0, resizeRaf = 0, orientDirty = false, visible = !doc.hidden, inView = true, clockOff = 0, lastTs = now(), roDpr = getDpr();
  const isCoarse = () => matchMedia("(pointer: coarse)").matches;
  const glOpts = { antialias: false, alpha: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: "low-power" };
  const releaseGl = dropCtx => {
    if (gl && !gl.isContextLost()) {
      for (const t of glTex) if (t) try { gl.deleteTexture(t); } catch {}
      if (glProg) try { gl.deleteProgram(glProg); } catch {}
      if (pendingProg) try { gl.deleteProgram(pendingProg); } catch {}
      if (dropCtx) try { gl.getExtension("WEBGL_lose_context")?.loseContext(); } catch {}
    }
    glTex.length = 0; glProg = null; pendingProg = null; kpcExt = null; slots = null;
    if (dropCtx) { sky.width = 1; sky.height = 1; }
  };
  const simNow = (ts = now()) => {
    const dt = ts - lastTs;
    if (dt > 100) clockOff += dt - 100;
    lastTs = ts;
    return ts - clockOff;
  };
  const stopLoop = () => { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } };
  const schedule = () => { if (gone || !awake || !visible || !checkView() || rafId) return; rafId = requestAnimationFrame(tick); };
  const text = (at, long) => new TextDecoder().decode(new Uint8Array(rust.memory.buffer, at, long));
  const give = words => { const b = new TextEncoder().encode(words), at = rust.room(b.length); new Uint8Array(rust.memory.buffer, at, b.length).set(b); };
  const inRust = work => { busy = true; const out = work(); busy = false; while (later.length) later.shift()(); return out; };
  const checkView = () => { const r = sky.getBoundingClientRect(); inView = r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; if (!inView) stopLoop(); return inView; };
  const tick = ts => {
    rafId = 0;
    if (gone || !visible || !checkView()) return;
    awake = !!inRust(() => rust.frame(simNow(ts ?? now())));
    if (awake) schedule();
  };
  const tell = (kind, what = -1, x = 0, y = 0, words = null) => {
    if (busy) { later.push(() => tell(kind, what, x, y, words)); return 0; }
    if (words !== null) give(words);
    const stay = inRust(() => rust.event(kind, what, x, y, simNow()));
    if (!awake) { awake = true; schedule(); }
    return stay;
  };
  const syncSize = entry => {
    if (window.visualViewport && window.visualViewport.scale > 1.02) return;
    let [w, h] = box();
    const dp = entry?.devicePixelContentBoxSize?.[0], cr = entry?.contentRect;
    if (dp && cr && cr.width > 0) {
      w = Math.max(1, Math.round(cr.width));
      h = Math.max(1, Math.round(cr.height));
      roDpr = Math.min(dp.inlineSize / cr.width, dprCap());
    } else if (cr && cr.width > 0 && cr.height > 0) {
      w = Math.max(1, Math.round(cr.width));
      h = Math.max(1, Math.round(cr.height));
      roDpr = getDpr();
    }
    if (isCoarse() && !orientDirty && lastW > 0 && w === lastW && Math.abs(h - lastH) < 140) return;
    orientDirty = false;
    if (w !== lastW || h !== lastH) { lastW = w; lastH = h; tell(3, -1, w, h); }
  };
  let pendingEntry = null;
  const queueSize = entry => { pendingEntry = entry || null; if (!resizeRaf) resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; syncSize(pendingEntry); pendingEntry = null; }); };
  const orders = {
    style: (e, name, value) => e.style.setProperty(name, value), class: (e, name, value) => e.classList.toggle(name, value === "1"),
    set: (e, name, value) => e.setAttribute(name, value), is: (e, name, value) => { e[name] = name === "value" ? value : +value; },
    focus: (e, quiet) => e.focus({ preventScroll: true, focusVisible: !quiet }), quiet: () => doc.activeElement?.blur(),
    go: (e, _, value) => { location.href = value; },
    say: (e, who, value) => { const p = doc.createElement("p"); p.className = who + " new"; p.textContent = value; e.append(p); e.scrollTop = e.scrollHeight; },
  };
  const page = {
    rect(at, long, i, out) {
      const e = all(text(at, long))[i]; if (!e) return 0;
      const r = e.getBoundingClientRect(), sr = e.closest("#home") ? sky.getBoundingClientRect() : { left: 0, top: 0 };
      new Float32Array(rust.memory.buffer, out, 5).set([r.left - sr.left, r.top - sr.top, r.width, r.height, parseFloat(getComputedStyle(e).fontSize)]);
      return 1;
    },
    read(at, long, i) { const [what, name] = text(at, long).split("\t"), got = all(what)[i]?.getAttribute(name) ?? null; if (got === null) return 0; give(got); return 1; },
    write(at, long) { for (const line of text(at, long).split("\n")) { const [what, i, kind, name, value] = line.split("\t"), e = all(what)[i]; if (e) orders[kind](e, name, value); } },
    size(w, h) { if (!gl || gl.isContextLost()) return; sky.width = Math.max(1, Math.round(w)); sky.height = Math.max(1, Math.round(h)); gl.viewport(0, 0, sky.width, sky.height); },
    draw(at, long) {
      if (!gl || gl.isContextLost()) return;
      if (!slots) {
        if (!pendingProg) return;
        if (kpcExt && !gl.getProgramParameter(pendingProg, kpcExt.COMPLETION_STATUS_KHR)) { awake = true; schedule(); return; }
        const p = pendingProg; pendingProg = null;
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { gl.deleteProgram(p); return; }
        glProg = p; gl.useProgram(p); slots = gl.getUniformLocation(p, "v");
        ["grain", "land", "face"].forEach((name, i) => gl.uniform1i(gl.getUniformLocation(p, name), i));
      }
      gl.uniform4fv(slots, new Float32Array(rust.memory.buffer, at, long)); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!doc.getElementById("home")?.classList.contains("gl-live")) requestAnimationFrame(() => { if (slots && !gl?.isContextLost?.()) doc.getElementById("home")?.classList.add("gl-live"); });
    },
    program(v, vl, f, fl) {
      if (!gl || gl.isContextLost()) return 0;
      if (glProg) { try { gl.deleteProgram(glProg); } catch {} glProg = null; }
      if (pendingProg) { try { gl.deleteProgram(pendingProg); } catch {} pendingProg = null; }
      slots = null;
      const p = gl.createProgram(), sh = [];
      const add = (kind, code) => { const s = gl.createShader(kind); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); sh.push(s); };
      add(gl.VERTEX_SHADER, text(v, vl)); add(gl.FRAGMENT_SHADER, text(f, fl)); gl.linkProgram(p);
      for (const s of sh) { gl.detachShader(p, s); gl.deleteShader(s); }
      kpcExt = kpcExt || gl.getExtension("KHR_parallel_shader_compile");
      if (kpcExt) { pendingProg = p; return 1; }
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { gl.deleteProgram(p); return 0; }
      glProg = p; gl.useProgram(p);
      slots = gl.getUniformLocation(p, "v");
      ["grain", "land", "face"].forEach((name, i) => gl.uniform1i(gl.getUniformLocation(p, name), i));
      return 1;
    },
    picture(which, at, wide, high, deep) {
      if (!gl || gl.isContextLost()) return;
      if (glTex[which]) { try { gl.deleteTexture(glTex[which]); } catch {} }
      const tex = gl.createTexture(); glTex[which] = tex;
      gl.activeTexture(gl.TEXTURE0 + which); gl.bindTexture(gl.TEXTURE_2D, tex);
      const data = deep ? new Float32Array(rust.memory.buffer, at, wide * high) : new Uint8Array(rust.memory.buffer, at, wide * high * 4), kinds = deep ? [gl.R16F, gl.RED, gl.FLOAT] : [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE];
      gl.texImage2D(gl.TEXTURE_2D, 0, kinds[0], wide, high, 0, kinds[1], kinds[2], data);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, which ? gl.LINEAR : gl.NEAREST);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    },
  };
  const wasmReady = fetch(sky.dataset.wasm).then(async r => {
    if (!r.ok) throw Error(`wasm ${r.status}`);
    const raw = new Uint8Array(await r.arrayBuffer());
    const bytes = (raw[0] === 0x1f && raw[1] === 0x8b) ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : raw.buffer;
    return (wasmMod = await WebAssembly.compile(bytes));
  });
  if (doc.prerendering) await new Promise(r => doc.addEventListener("prerenderingchange", r, { once: true }));
  sky.addEventListener("webglcontextcreationerror", e => { e.preventDefault(); console.warn("light webgl2 creation error:", e.statusMessage || "unknown"); });
  gl = sky.getContext("webgl2", glOpts);
  if (!gl) { doc.documentElement.classList.add("plain"); doc.documentElement.classList.remove("before"); return; }
  wasmMod = await wasmReady;
  rust = (await WebAssembly.instantiate(wasmMod, { page })).exports;
  [lastW, lastH] = box();
  if (!inRust(() => rust.start(lastW, lastH, roDpr, calm, seen, simNow()))) { doc.documentElement.classList.add("plain"); doc.documentElement.classList.remove("before"); return; }
  inRust(() => rust.frame(simNow()));
  if (slots) requestAnimationFrame(() => { if (slots && !gl?.isContextLost?.()) doc.getElementById("home")?.classList.add("gl-live"); });
  try { sessionStorage.lit = 1; } catch {} doc.documentElement.classList.remove("before");
  const wake = () => { if (!gone) { awake = true; schedule(); } };
  sky.addEventListener("webglcontextlost", e => { e.preventDefault(); stopLoop(); glProg = null; pendingProg = null; kpcExt = null; glTex.length = 0; slots = null; doc.getElementById("home")?.classList.remove("gl-live"); doc.documentElement.classList.add("plain"); });
  sky.addEventListener("webglcontextrestored", () => {
    gl = sky.getContext("webgl2", glOpts);
    if (gl && !gl.isContextLost() && rust?.reupload && inRust(() => rust.reupload(simNow()))) {
      doc.documentElement.classList.remove("plain"); lastW = lastH = 0; syncSize(); if (slots) requestAnimationFrame(() => doc.getElementById("home")?.classList.add("gl-live")); wake();
    }
  });
  window.__auhLight = {
    ready: true,
    calm: !!calm,
    beat: i => { if (gone || !rust?.beat) return; inRust(() => rust.beat(i | 0, simNow())); wake(); },
    settle: () => { if (gone || !rust?.settle) return; inRust(() => rust.settle(simNow())); wake(); },
  };
  calmMq.addEventListener?.("change", e => {
    calm = e.matches;
    if (window.__auhLight) window.__auhLight.calm = calm;
    if (calm && !gone && rust?.settle) { inRust(() => rust.settle(simNow())); wake(); } else if (!calm) wake();
  });
  dispatchEvent(new CustomEvent("auh:light-ready"));
  doc.fonts?.ready?.then(() => { if (!gone) { syncSize(); wake(); } });
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(entries => queueSize(entries[entries.length - 1]));
    try { ro.observe(sky, { box: "device-pixel-content-box" }); }
    catch { ro.observe(sky); }
  }
  doc.addEventListener("visibilitychange", () => {
    visible = !doc.hidden;
    if (!visible) stopLoop();
    else schedule();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      const e = entries[entries.length - 1];
      inView = !e || e.isIntersecting;
      if (!inView) stopLoop();
      else schedule();
    }, { threshold: 0 }).observe(sky);
  }
  const here = () => decodeURIComponent(location.hash.slice(1));
  if (here()) tell(6, -1, 0, 0, here()); else tell(4);
  const home = doc.getElementById("home"), ui = "a, button, input, dialog, #panel";
  let held = false, holdId = -1;
  const local = e => { const r = sky.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  if (home) {
    home.addEventListener("pointerdown", e => {
      if ((e.pointerType === "mouse" && e.button !== 0) || e.target?.closest?.(ui)) return;
      const [x, y] = local(e);
      if (inRust(() => rust.grab(x, y, simNow())) === 1) {
        held = true; holdId = e.pointerId;
        if (rust.aim) inRust(() => rust.aim(0, 0, 0, simNow()));
        home.classList.add("held"); home.classList.remove("grab-ready");
        try { home.setPointerCapture(e.pointerId); } catch {}
        dispatchEvent(new CustomEvent("auh:light-grab"));
        e.preventDefault(); wake();
      } else if (rust.aim) {
        inRust(() => rust.aim(x, y, 1, simNow())); wake();
      }
    });
    home.addEventListener("pointermove", e => {
      const [x, y] = local(e);
      if (held && e.pointerId === holdId) { inRust(() => rust.drag(x, y, simNow())); wake(); }
      else {
        if (rust.aim) { inRust(() => rust.aim(x, y, 1, simNow())); wake(); }
        if (e.pointerType === "mouse") {
          home.classList.toggle("grab-ready", !e.target?.closest?.(ui) && inRust(() => rust.hit_planet(x, y)) === 1);
        }
      }
    }, { passive: true });
    home.addEventListener("pointerleave", () => { if (!held && rust.aim) { inRust(() => rust.aim(0, 0, 0, simNow())); wake(); } });
    const endDrag = e => {
      if (!held || (e && e.pointerId !== holdId)) return;
      held = false; holdId = -1; home.classList.remove("held");
      try { if (e && home.hasPointerCapture?.(e.pointerId)) home.releasePointerCapture(e.pointerId); } catch {}
      inRust(() => rust.drop_hand()); wake();
    };
    for (const kind of ["pointerup", "pointercancel", "lostpointercapture"]) home.addEventListener(kind, endDrag);
  }
  const spot = e => +(e?.closest?.("[data-do]")?.dataset.do ?? -1), point = what => { if (what !== on) tell(1, on = what); };
  for (const kind of ["pointermove", "pointerdown"]) addEventListener(kind, e => point(spot(doc.elementFromPoint(e.clientX, e.clientY))), { passive: true });
  doc.documentElement.addEventListener("pointerleave", () => { point(-1); if (!held) home?.classList.remove("grab-ready"); });
  addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) point(spot(e.target)); });
  addEventListener("focusout", e => { if (!e.relatedTarget && !e.target.matches(":hover")) point(-1); });
  addEventListener("click", e => { if (!e.metaKey && !e.ctrlKey && tell(2, spot(e.target))) e.preventDefault(); });
  addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.keyCode === 229) return;
    if (doc.querySelector("dialog[open]") || e.target?.closest?.("input, textarea, select, [contenteditable]")) return;
    const by = { Escape: 0, ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (by !== undefined) tell(5, by);
  });
  addEventListener("submit", e => { if (e.target.closest("#panel")) { e.preventDefault(); tell(7, -1, 0, 0, doc.getElementById("line").value); } });
  addEventListener("hashchange", () => tell(6, -1, 0, 0, here())); addEventListener("resize", () => queueSize()); addEventListener("orientationchange", () => { orientDirty = true; queueSize(); }); addEventListener("scroll", () => { if (checkView()) tell(4); }, { capture: true, passive: true });
  addEventListener("pagehide", e => { gone = true; stopLoop(); if (resizeRaf) { cancelAnimationFrame(resizeRaf); resizeRaf = 0; } releaseGl(!e.persisted); });
  addEventListener("pageshow", e => {
    if (!e.persisted) return;
    gone = false; visible = !doc.hidden;
    if (!gl || gl.isContextLost() || !glProg) {
      gl = sky.getContext("webgl2", glOpts);
      if (gl && !gl.isContextLost() && rust?.reupload && inRust(() => rust.reupload(simNow()))) doc.documentElement.classList.remove("plain");
    }
    lastW = lastH = 0; syncSize(); if (checkView()) wake();
  });
})().catch(e => { console.error(e); document.documentElement.classList.add("plain"); document.documentElement.classList.remove("before"); });
