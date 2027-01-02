"use strict";
(() => {
  const doc = document, root = doc.documentElement, byId = id => doc.getElementById(id);
  const setText = (el, val) => { if (el) el.textContent = val || ""; };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v)), lerp = (a, b, t) => a + (b - a) * t;
  const now = () => performance.now(), reduceMq = matchMedia("(prefers-reduced-motion: reduce)"); let reduce = reduceMq.matches;

  let audioCtx = null;
  const sfx = kind => {
    if (reduce) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
      audioCtx = audioCtx || new Ctx(); if (audioCtx.state === "suspended") audioCtx.resume();
      const t = audioCtx.currentTime, osc = audioCtx.createOscillator(), g = audioCtx.createGain(), isStop = kind === "stop";
      osc.type = isStop ? "sine" : "triangle"; osc.frequency.setValueAtTime(isStop ? 180 : 920, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(isStop ? 0.045 : 0.032, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (isStop ? 0.072 : 0.014));
      osc.connect(g).connect(audioCtx.destination); osc.start(t); osc.stop(t + (isStop ? 0.077 : 0.018));
    } catch {}
  };
  reduceMq.addEventListener?.("change", e => { reduce = e.matches; if (reduce && audioCtx?.state === "running") audioCtx.suspend?.().catch?.(() => {}); });
  const bindRoving = (btns, move) => btns.forEach((b, i) => b.addEventListener("keydown", ev => {
    const k = ev.code, n = btns.length, j = k === "ArrowRight" ? (i + 1) % n : k === "ArrowLeft" ? (i - 1 + n) % n : k === "Home" ? 0 : k === "End" ? n - 1 : -1;
    if (j < 0) return; ev.preventDefault(); move(j); btns[j]?.focus();
  }));

  const atlas = byId("atlas"), coordsEl = byId("atlas-coords");
  if (atlas && coordsEl) {
    let coords = [];
    try { coords = JSON.parse(coordsEl.textContent) || []; } catch {}
    if (coords.length) {
      const AUTO_MS = 8000, canvas = byId("proof-globe"), leaderSvg = byId("globe-leader"), leaderHalo = byId("leader-halo"), leaderLine = byId("leader-line"), leaderDot = byId("leader-dot");
      const popupLayer = byId("globe-popup-layer"), dockEl = byId("globe-dock"), progressFill = byId("dock-progress-fill");
      const posEl = byId("atlas-pos"), nowEl = byId("atlas-now"), playBtn = byId("atlas-play"), announceEl = byId("atlas-announce");
      const stepBtns = [...atlas.querySelectorAll(".atlas-step[data-dir]")], stories = [...atlas.querySelectorAll(".dock-story[data-idx]")], popupWraps = [...atlas.querySelectorAll(".globe-popup-wrap[data-idx]")];

      const qp = new URLSearchParams(location.search), stopParam = qp.get("stop");
      let fromHome = qp.get("from") === "home";
      try { if (sessionStorage.getItem("auh_from_home") === "1") { fromHome = true; sessionStorage.removeItem("auh_from_home"); } } catch {}
      const startIdx = stopParam ? Math.max(0, coords.findIndex(c => c?.id === stopParam)) : 0;

      let curIdx = startIdx, userPaused = reduce, hoverPopup = false, hoverDock = false, focusPopup = false, focusDock = false, visible = !doc.hidden, inView = true;
      let slideElapsed = 0, lastTick = 0, clockOff = 0, hiddenAt = 0, rust = null, gl = null, glProg = null, pendingProg = null, kpcExt = null, glTex = [], slotsLoc = null, glReady = false, awake = false, initBusy = false;
      let rafId = 0, resizeRaf = 0, held = null, downX = 0, downY = 0, moved = false, lastW = 0, lastH = 0, lastDpr = 0, leaderW = 0, leaderH = 0, wasmMod = null, canvasObserved = false;
      const lowBandwidth = () => !!(navigator.connection?.saveData || /^(slow-2g|2g)$/.test(navigator.connection?.effectiveType || ""));
      const simNow = () => now() - clockOff, canRender = () => visible && !doc.hidden && inView;
      const maxDpr = () => (matchMedia("(pointer: coarse)").matches || navigator.connection?.saveData) ? 1.5 : 2;
      const halt = () => { awake = false; lastTick = 0; if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } };
      let cachedLr = null, cachedCr = null, cachedCardRect = null;
      const nudgeEl = byId("proof-nudge"), nudgeClose = byId("nudge-close"), NUDGE_KEY = "auh_proof_nudge_dismissed";
      const touchHint = byId("globe-touch-hint"), TOUCH_KEY = "auh_proof_touched";
      try { if (touchHint && sessionStorage.getItem(TOUCH_KEY) === "1") touchHint.hidden = true; } catch {}
      const manualStops = new Set();
      let nudgeShown = false, nudgeTimer = 0, dwellLeft = 45000, dwellAt = 0;
      const nudgeDismissed = () => { try { return sessionStorage.getItem(NUDGE_KEY) === "1"; } catch { return false; } };
      const pauseDwell = () => { if (nudgeTimer) { clearTimeout(nudgeTimer); nudgeTimer = 0; dwellLeft = Math.max(0, dwellLeft - (now() - dwellAt)); } };
      const showNudge = () => { if (!nudgeEl || nudgeShown || nudgeDismissed()) return; pauseDwell(); nudgeShown = true; nudgeEl.hidden = false; };
      const armDwell = () => { if (nudgeShown || nudgeDismissed() || doc.hidden || nudgeTimer) return; dwellAt = now(); nudgeTimer = setTimeout(showNudge, dwellLeft); };
      nudgeClose?.addEventListener("click", () => { if (nudgeEl) nudgeEl.hidden = true; pauseDwell(); try { sessionStorage.setItem(NUDGE_KEY, "1"); } catch {} });

      const isPaused = () => userPaused || hoverPopup || hoverDock || focusPopup || focusDock || held !== null || !canRender();
      const setProgress = frac => { if (progressFill) progressFill.style.transform = `scaleX(${clamp(frac, 0, 1).toFixed(4)})`; };
      const syncPlayBtn = () => { if (!playBtn) return; playBtn.setAttribute("aria-pressed", String(userPaused)); playBtn.setAttribute("aria-label", userPaused ? "Play slideshow" : "Pause slideshow"); playBtn.textContent = userPaused ? "Play" : "Pause"; playBtn.classList.toggle("is-paused", userPaused); };
      const stageBox = () => { const r = canvas?.getBoundingClientRect(); return [Math.max(1, Math.round(r?.width || canvas?.clientWidth || innerWidth || 1440)), Math.max(1, Math.round(r?.height || canvas?.clientHeight || innerHeight || 720))]; };
      const canvasPt = ev => { const r = canvas.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
      const readStr = (at, long) => new TextDecoder().decode(new Uint8Array(rust.memory.buffer, at, long));
      const callRust = (fn, ...args) => { if (!glReady || typeof rust?.[fn] !== "function") return 0; try { return rust[fn](...args); } catch (err) { console.error(`proof wasm ${fn}:`, err); return 0; } };
      const hideLeader = () => { leaderSvg.classList.remove("is-linked"); leaderSvg.style.opacity = "0"; leaderHalo?.setAttribute("d", ""); leaderLine.setAttribute("d", ""); };
      const measureLeader = () => {
        if (!leaderSvg || !canvas || innerWidth < 960) { cachedLr = cachedCr = cachedCardRect = null; return; }
        cachedLr = leaderSvg.getBoundingClientRect(); cachedCr = canvas.getBoundingClientRect();
        const pr = popupLayer?.getBoundingClientRect(), activeWrap = popupWraps.find(el => Number(el.dataset.idx) === curIdx);
        const cardEl = activeWrap?.querySelector(".popup-card, .rcp-frame") || activeWrap, cw = cardEl?.offsetWidth || pr?.width || 0, ch = cardEl?.offsetHeight || pr?.height || 0;
        cachedCardRect = pr && pr.width >= 1 && ch >= 1 ? { left: pr.left, right: pr.left + cw, top: pr.top, bottom: pr.top + ch, width: cw, height: ch } : (pr?.width >= 1 ? pr : null);
        if (cachedLr.width >= 1 && cachedLr.height >= 1) { const rw = Math.round(cachedLr.width), rh = Math.round(cachedLr.height); if (rw !== leaderW || rh !== leaderH) { leaderW = rw; leaderH = rh; leaderSvg.setAttribute("viewBox", `0 0 ${rw} ${rh}`); } }
      };
      const updateLeader = () => {
        if (!leaderSvg || !leaderLine || !leaderDot) return;
        if (!glReady || !canvas || innerWidth < 960) return hideLeader();
        const rawPx = callRust("pin_x"), rawPy = callRust("pin_y"), vis = clamp(callRust("pin_vis"), 0, 1);
        if (!(vis > 0.2 && rawPx > 0 && rawPy > 0)) return hideLeader();
        if (!cachedLr || !cachedCr || !cachedCardRect) measureLeader();
        const lr = cachedLr, cr = cachedCr, cardRect = cachedCardRect;
        if (!lr || !cr || !cardRect || lr.width < 1 || lr.height < 1 || cardRect.width < 1 || cardRect.height < 1) return hideLeader();
        const px = rawPx + (cr.left - lr.left), py = rawPy + (cr.top - lr.top), cardLeft = cardRect.left - lr.left, cardRight = cardRect.right - lr.left, ay = (cardRect.top - lr.top) + cardRect.height * 0.5;
        const ax = px < cardLeft ? cardLeft : (Math.abs(px - cardLeft) <= Math.abs(cardRight - px) ? cardLeft : cardRight);
        const cx = (px + ax) * 0.5, cy = (py + ay) * 0.5 - clamp(Math.hypot(ax - px, ay - py) * 0.16, 18, 72);
        const d = `M${px.toFixed(1)} ${py.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)}`;
        leaderHalo?.setAttribute("d", d); leaderLine.setAttribute("d", d); leaderDot.setAttribute("cx", px.toFixed(1)); leaderDot.setAttribute("cy", py.toFixed(1));
        leaderSvg.classList.add("is-linked"); leaderSvg.style.opacity = vis.toFixed(3);
      };

      const applyPopOrigin = (wrap, animate) => {
        if (!wrap) return;
        const ar = atlas.getBoundingClientRect(), pr = (popupLayer || wrap).getBoundingClientRect();
        const popCx = (pr.left - ar.left) + pr.width * 0.5, popCy = (pr.top - ar.top) + pr.height * 0.5;
        let origX = ar.width * 0.3, origY = ar.height * 0.5;
        if (glReady && canvas) {
          const cr = canvas.getBoundingClientRect(), usePin = callRust("pin_vis") >= 0.05;
          origX = callRust(usePin ? "pin_x" : "globe_cx") + (cr.left - ar.left);
          origY = callRust(usePin ? "pin_y" : "globe_cy") + (cr.top - ar.top);
        }
        wrap.style.setProperty("--pop-dx", `${clamp(origX - popCx, -420, 420).toFixed(1)}px`);
        wrap.style.setProperty("--pop-dy", `${clamp(origY - popCy, -420, 420).toFixed(1)}px`);
        wrap.classList.remove("is-popping");
        if (animate && !reduce) { void wrap.offsetWidth; wrap.classList.add("is-popping"); }
      };

      const tick = () => {
        rafId = 0;
        if (!awake || !canRender()) return halt();
        const t = now(), dt = lastTick > 0 ? clamp(t - lastTick, 0, 100) : 0;
        lastTick = t;
        if (!isPaused()) {
          slideElapsed += dt;
          if (slideElapsed >= AUTO_MS) { slideElapsed = 0; goToStop(curIdx + 1, { animate: true }); }
          setProgress(slideElapsed / AUTO_MS);
        }
        const globeMoving = glReady ? (!!callRust("frame", simNow()) && (updateLeader(), true) || (updateLeader(), false)) : false;
        if (globeMoving || !isPaused() || held !== null) rafId = requestAnimationFrame(tick);
        else halt();
      };
      const wake = () => { if (canRender() && !rafId) { awake = true; lastTick = 0; rafId = requestAnimationFrame(tick); } };

      const goToStop = (rawIdx, { animate = true, manual = false } = {}) => {
        curIdx = ((rawIdx % coords.length) + coords.length) % coords.length;
        slideElapsed = 0; setProgress(0);
        const stop = coords[curIdx] || {};
        setText(posEl, `${curIdx + 1} / ${coords.length}`); setText(nowEl, stop.city || "");
        if (manual) setText(announceEl, `Stop ${curIdx + 1} of ${coords.length}: ${stop.city || ""}`);
        stories.forEach(el => { const on = Number(el.dataset.idx) === curIdx; el.classList.toggle("is-active", on); el.setAttribute("aria-hidden", String(!on)); });
        let activeWrap = null;
        popupWraps.forEach(el => { const on = Number(el.dataset.idx) === curIdx; el.hidden = !on; el.classList.toggle("is-active", on); if (on) activeWrap = el; else el.classList.remove("is-popping"); });
        if (glReady) callRust("focus_proof_stop", curIdx, simNow());
        applyPopOrigin(activeWrap, animate); measureLeader(); updateLeader(); wake();
        if (manual) { manualStops.add(curIdx); if (manualStops.size >= 4) showNudge(); }
      };

      const syncSize = entries => {
        if (!glReady || (window.visualViewport && window.visualViewport.scale > 1.02)) return;
        const e = Array.isArray(entries) ? entries[0] : null, dp = e?.devicePixelContentBoxSize?.[0], cr = e?.contentRect;
        const [w, h] = cr ? [Math.max(1, Math.round(cr.width)), Math.max(1, Math.round(cr.height))] : stageBox(), dpr = clamp(dp ? dp.inlineSize / Math.max(1, w) : (devicePixelRatio || 1), 0.5, maxDpr());
        if (w !== lastW || h !== lastH || Math.abs(dpr - lastDpr) > 0.01) { lastW = w; lastH = h; lastDpr = dpr; callRust("resize", w, h, dpr, simNow()); measureLeader(); updateLeader(); wake(); }
        else { measureLeader(); updateLeader(); }
      };
      let pendingEntries = null;
      const scheduleResize = entries => { pendingEntries = entries || null; if (!resizeRaf) resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; syncSize(pendingEntries); pendingEntries = null; }); };
      const dropGl = dropCtx => {
        hideLeader?.();
        if (gl && !gl.isContextLost()) { for (const t of glTex) if (t) try { gl.deleteTexture(t); } catch {} if (glProg) try { gl.deleteProgram(glProg); } catch {} if (pendingProg) try { gl.deleteProgram(pendingProg); } catch {} if (dropCtx) try { gl.getExtension("WEBGL_lose_context")?.loseContext(); } catch {} }
        glTex.length = 0; glProg = null; pendingProg = null; kpcExt = null; slotsLoc = null; glReady = false;
        if (dropCtx && canvas) { canvas.width = 1; canvas.height = 1; }
      };
      const finishProg = () => {
        if (slotsLoc) return true;
        if (!pendingProg || !gl || gl.isContextLost()) return false;
        if (kpcExt && !gl.getProgramParameter(pendingProg, kpcExt.COMPLETION_STATUS_KHR)) { wake(); return false; }
        const p = pendingProg; pendingProg = null;
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); gl.deleteProgram(p); return false; }
        glProg = p; gl.useProgram(p); slotsLoc = gl.getUniformLocation(p, "v");
        ["grain", "land", "face", "borders"].forEach((name, i) => { const loc = gl.getUniformLocation(p, name); if (loc) gl.uniform1i(loc, i); });
        return true;
      };
      const page = {
        size(w, h) { if (!gl || gl.isContextLost()) return; canvas.width = Math.max(1, Math.round(w)); canvas.height = Math.max(1, Math.round(h)); gl.viewport(0, 0, canvas.width, canvas.height); },
        draw(ptr, count) { if (!gl || gl.isContextLost() || !rust?.memory || !finishProg()) return; gl.uniform4fv(slotsLoc, new Float32Array(rust.memory.buffer, ptr, count)); gl.drawArrays(gl.TRIANGLES, 0, 3); if (glReady && !root.classList.contains("gl-ready")) requestAnimationFrame(() => requestAnimationFrame(() => { if (glReady && slotsLoc) { root.classList.add("gl-ready"); atlas.classList.add("gl-ready"); } })); },
        program(v, vl, f, fl) {
          if (!gl || gl.isContextLost()) return 0;
          if (glProg) { try { gl.deleteProgram(glProg); } catch {} glProg = null; }
          if (pendingProg) { try { gl.deleteProgram(pendingProg); } catch {} pendingProg = null; }
          slotsLoc = null;
          const p = gl.createProgram(), sh = [], add = (k, src) => { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); sh.push(s); };
          add(gl.VERTEX_SHADER, readStr(v, vl)); add(gl.FRAGMENT_SHADER, readStr(f, fl)); gl.linkProgram(p);
          for (const s of sh) { gl.detachShader(p, s); gl.deleteShader(s); }
          kpcExt = kpcExt || gl.getExtension("KHR_parallel_shader_compile");
          if (kpcExt) { pendingProg = p; return 1; }
          if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); gl.deleteProgram(p); return 0; }
          glProg = p; gl.useProgram(p); slotsLoc = gl.getUniformLocation(p, "v");
          ["grain", "land", "face", "borders"].forEach((name, i) => { const loc = gl.getUniformLocation(p, name); if (loc) gl.uniform1i(loc, i); });
          return 1;
        },
        picture(which, ptr, wide, high, deep) {
          if (!gl || gl.isContextLost()) return;
          if (glTex[which]) { try { gl.deleteTexture(glTex[which]); } catch {} }
          const t = gl.createTexture(); glTex[which] = t;
          gl.activeTexture(gl.TEXTURE0 + which); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
          const data = deep ? new Float32Array(rust.memory.buffer, ptr, wide * high) : new Uint8Array(rust.memory.buffer, ptr, wide * high * 4);
          const kinds = deep ? [gl.R16F, gl.RED, gl.FLOAT] : [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE];
          gl.texImage2D(gl.TEXTURE_2D, 0, kinds[0], wide, high, 0, kinds[1], kinds[2], data);
          for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, which ? gl.LINEAR : gl.NEAREST);
          for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
        },
      };

      const initGl = async (restoring = false) => {
        if (initBusy || lowBandwidth() || !canvas?.dataset.wasm || !("DecompressionStream" in window)) return;
        initBusy = true;
        try {
          if (!wasmMod) {
            const res = await fetch(canvas.dataset.wasm);
            if (!res.ok) { console.error("proof wasm fetch failed:", res.status, canvas.dataset.wasm); return; }
            const raw = new Uint8Array(await res.arrayBuffer());
            const bytes = (raw[0] === 0x1f && raw[1] === 0x8b)
              ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : raw.buffer;
            wasmMod = await WebAssembly.compile(bytes);
          }
          if (doc.prerendering) await new Promise(resolve => doc.addEventListener("prerenderingchange", resolve, { once: true }));
          gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: "low-power" });
          if (!gl || gl.isContextLost()) { console.error("proof webgl2 unavailable"); return; }
          rust = (await WebAssembly.instantiate(wasmMod, { page })).exports;
          [lastW, lastH] = stageBox(); lastDpr = Math.min(devicePixelRatio || 1, maxDpr());
          const t0 = simNow();
          if (typeof rust?.start !== "function" || !rust.start(lastW, lastH, lastDpr, reduce ? 1 : 0, Date.now(), t0)) { console.error("proof wasm start failed"); root.classList.add("plain"); return; }
          glReady = true;
          coords.forEach((s, i) => callRust("set_proof_stop", i, Number(s.lon) || 0, Number(s.lat) || 0));
          if (!restoring && fromHome && startIdx === 0) requestAnimationFrame(() => { if (glReady) { callRust("enter_proof", 1, simNow()); wake(); } });
          else callRust("enter_proof", 0, t0);
          callRust("focus_proof_stop", curIdx, simNow());
          if (slotsLoc) requestAnimationFrame(() => { if (glReady && slotsLoc) { root.classList.add("gl-ready"); atlas.classList.add("gl-ready"); } });
          if (!canvasObserved) {
            canvasObserved = true;
            if ("ResizeObserver" in window) { const ro = new ResizeObserver(scheduleResize); try { ro.observe(canvas, { box: "device-pixel-content-box" }); } catch { ro.observe(canvas); } }
            if ("IntersectionObserver" in window) new IntersectionObserver(es => { const next = !!es[0]?.isIntersecting; if (next === inView) return; inView = next; if (!inView) halt(); else if (canRender() && glReady) { measureLeader(); updateLeader(); wake(); } }).observe(canvas);
          }
          measureLeader(); updateLeader(); wake();
        } finally { initBusy = false; }
      };

      const onGlFail = label => err => { console.error(label, err); dropGl(false); root.classList.remove("gl-ready"); atlas.classList.remove("gl-ready"); root.classList.add("plain"); };

      if (canvas) {
        canvas.addEventListener("webglcontextcreationerror", ev => { ev.preventDefault(); console.warn("proof webgl2 creation error:", ev.statusMessage || "unknown"); });
        canvas.addEventListener("webglcontextlost", ev => {
          ev.preventDefault(); halt(); held = null; dropGl(false);
          root.classList.remove("gl-ready", "held"); atlas.classList.remove("gl-ready"); canvas.classList.remove("is-dragging", "is-pin-hover");
        });
        canvas.addEventListener("webglcontextrestored", () => {
          gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: "low-power" });
          if (gl && !gl.isContextLost() && rust?.reupload && rust.reupload(simNow())) {
            glReady = true; if (slotsLoc) requestAnimationFrame(() => { if (glReady && slotsLoc) { root.classList.add("gl-ready"); atlas.classList.add("gl-ready"); } });
            measureLeader(); updateLeader(); wake(); return;
          }
          initGl(true).catch(onGlFail("proof webgl restore:"));
        });
        canvas.addEventListener("pointerdown", ev => {
          if (touchHint && !touchHint.hidden) { touchHint.hidden = true; try { sessionStorage.setItem(TOUCH_KEY, "1"); } catch {} }
          if (!glReady || (ev.pointerType === "mouse" && ev.button !== 0)) return;
          const [x, y] = canvasPt(ev); held = ev.pointerId; downX = ev.clientX; downY = ev.clientY; moved = false;
          try { canvas.setPointerCapture?.(ev.pointerId); } catch {}
          root.classList.add("held"); canvas.classList.add("is-dragging"); ev.preventDefault(); callRust("grab", x, y); wake();
        });
        canvas.addEventListener("pointermove", ev => {
          if (!glReady || held !== null || ev.pointerType !== "mouse") return;
          const [x, y] = canvasPt(ev); canvas.classList.toggle("is-pin-hover", callRust("hit_stop", x, y) >= 0);
        }, { passive: true });
        addEventListener("pointermove", ev => {
          if (!glReady || held !== ev.pointerId) return;
          if (!moved && Math.hypot(ev.clientX - downX, ev.clientY - downY) > 5) moved = true;
          const [x, y] = canvasPt(ev); callRust("drag", x, y, simNow()); wake();
        }, { passive: true });
        canvas.addEventListener("pointerleave", () => canvas.classList.remove("is-pin-hover"));
        const endDrag = ev => {
          if (held !== ev.pointerId) return;
          const hitOk = ev.type === "pointerup" && !moved;
          held = null; moved = false; root.classList.remove("held"); canvas.classList.remove("is-dragging");
          try { if (canvas.hasPointerCapture?.(ev.pointerId)) canvas.releasePointerCapture(ev.pointerId); } catch {}
          if (!glReady) return;
          callRust("drop");
          if (hitOk) { const [x, y] = canvasPt(ev), hit = callRust("hit_stop", x, y); if (hit >= 0 && hit < coords.length) { sfx("step"); goToStop(hit, { animate: true, manual: true }); return; } }
          wake();
        };
        for (const kind of ["pointerup", "pointercancel"]) addEventListener(kind, endDrag);
        canvas.addEventListener("lostpointercapture", endDrag);
        addEventListener("resize", () => scheduleResize()); addEventListener("orientationchange", () => scheduleResize());
        initGl(false).catch(onGlFail("proof webgl init:"));
      }

      const bindPause = (el, setHover, setFocus) => {
        if (!el) return;
        el.addEventListener("pointerenter", ev => { if (ev.pointerType === "mouse") setHover(true); });
        el.addEventListener("pointerleave", () => { setHover(false); if (!isPaused()) wake(); });
        el.addEventListener("focusin", () => setFocus(true));
        el.addEventListener("focusout", ev => { if (!el.contains(ev.relatedTarget)) { setFocus(false); if (!isPaused()) wake(); } });
      };
      bindPause(popupLayer, v => { hoverPopup = v; }, v => { focusPopup = v; });
      bindPause(dockEl, v => { hoverDock = v; }, v => { focusDock = v; });

      if (popupLayer) {
        popupLayer.addEventListener("animationend", ev => { if (ev.target?.classList?.contains("globe-popup-wrap")) { measureLeader(); updateLeader(); } });
        let swId = null, sx = 0, sy = 0, lastX = 0, lastT = 0, vel = 0, swLock = false, swEl = null, sDx = 0, snapTm = 0;
        const resetSw = snap => {
          if (swEl) {
            const el = swEl; el.classList.remove("is-swiping");
            if (snap && !reduce) { el.classList.add("is-snapping"); el.style.transform = el.style.opacity = ""; clearTimeout(snapTm); snapTm = setTimeout(() => el.classList.remove("is-snapping"), 290); }
            else { el.classList.remove("is-snapping"); el.style.transform = el.style.opacity = ""; }
          }
          swId = swEl = null; swLock = false; sDx = vel = 0;
        };
        popupLayer.addEventListener("pointerdown", ev => { if ((ev.pointerType === "mouse" && ev.button !== 0) || ev.target?.closest?.("a,button,input,textarea,select")) return; resetSw(false); swId = ev.pointerId; sx = lastX = ev.clientX; sy = ev.clientY; lastT = now(); swEl = popupWraps.find(el => Number(el.dataset.idx) === curIdx) || null; }, { passive: true });
        addEventListener("pointermove", ev => { if (swId !== ev.pointerId) return; const dx = ev.clientX - sx, dy = ev.clientY - sy, t = now(), dt = t - lastT; if (dt > 0) vel = 0.65 * vel + 0.35 * ((ev.clientX - lastX) / dt); lastX = ev.clientX; lastT = t; if (!swLock) { if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.25) swLock = true; else if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) return resetSw(false); } if (!swLock) return; sDx = dx; if (!reduce && swEl) { const d = Math.max(260, popupLayer.clientWidth), adx = Math.abs(dx), tx = Math.sign(dx) * ((adx * d * 0.55) / (d + adx * 0.55)); swEl.classList.remove("is-snapping"); swEl.classList.add("is-swiping"); swEl.style.transform = `translateX(${tx.toFixed(1)}px)`; swEl.style.opacity = lerp(1, 0.72, Math.abs(tx) / (d * 0.55)).toFixed(3); } }, { passive: true });
        for (const kind of ["pointerup", "pointercancel"]) addEventListener(kind, ev => { if (swId !== ev.pointerId) return; const d = Math.max(260, popupLayer.clientWidth), dx = sDx || (ev.clientX - sx), wasLocked = swLock, v = vel, step = kind === "pointerup" && wasLocked && (Math.abs(dx) >= d * 0.22 || Math.abs(v) >= 0.45) ? (dx < 0 ? 1 : -1) : 0; resetSw(wasLocked && !step); if (step) { sfx("step"); goToStop(curIdx + step, { animate: true, manual: true }); } });
      }

      playBtn?.addEventListener("click", ev => { userPaused = !userPaused; syncPlayBtn(); sfx("step"); if (!userPaused) { if (ev.detail > 0) focusDock = false; lastTick = 0; wake(); } });
      stepBtns.forEach(btn => btn.addEventListener("click", ev => { if (ev.detail > 0) focusDock = false; sfx("step"); goToStop(curIdx + (Number(btn.dataset.dir) || 1), { animate: true, manual: true }); }));
      doc.addEventListener("click", ev => {
        const jump = ev.target?.closest?.(".rcp-jump[data-jump-idx]"), jumpIdx = jump ? Number(jump.dataset.jumpIdx) : NaN;
        if (!Number.isFinite(jumpIdx)) return;
        sfx("step"); atlas.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); goToStop(jumpIdx, { animate: true, manual: true });
      });
      doc.addEventListener("visibilitychange", () => {
        visible = !doc.hidden;
        if (doc.hidden) { hiddenAt = now(); halt(); pauseDwell(); if (audioCtx?.state === "running") audioCtx.suspend?.().catch?.(() => {}); }
        else { if (hiddenAt) { clockOff += now() - hiddenAt; hiddenAt = 0; } lastTick = 0; armDwell(); if (canRender() && (!isPaused() || glReady)) wake(); }
      });
      addEventListener("pagehide", ev => {
        halt(); pauseDwell();
        if (resizeRaf) { cancelAnimationFrame(resizeRaf); resizeRaf = 0; }
        if (audioCtx) { try { (ev.persisted ? audioCtx.suspend?.() : audioCtx.close?.())?.catch?.(() => {}); } catch {} if (!ev.persisted) audioCtx = null; }
        dropGl(!ev.persisted);
      });
      addEventListener("pageshow", e => {
        if (!e.persisted) return;
        visible = !doc.hidden; inView = true;
        if (!gl || gl.isContextLost() || !glReady) initGl(true).catch(onGlFail("proof bfcache restore:"));
        else { lastW = lastH = 0; scheduleResize(); wake(); }
      });
      doc.addEventListener("keydown", ev => {
        if ((ev.code !== "ArrowLeft" && ev.code !== "ArrowRight") || ev.altKey || ev.ctrlKey || ev.metaKey) return;
        const t = ev.target;
        if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName) || t.closest(".sheet-tabs,.rcp-filters"))) return;
        if (doc.querySelector("dialog[open]")) return;
        ev.preventDefault(); goToStop(curIdx + (ev.code === "ArrowRight" ? 1 : -1), { animate: true, manual: true });
      });
      reduceMq.addEventListener?.("change", e => { if (e.matches) { userPaused = true; syncPlayBtn(); halt(); } });
      syncPlayBtn(); goToStop(startIdx, { animate: false }); armDwell();
    }
  }

  const gallery = byId("all-receipts");
  if (gallery) {
    gallery.querySelectorAll(".rcp-frame").forEach(fr => fr.classList.remove("is-stagger", "is-capstone"));
  }

  const lazyImgs = [...doc.querySelectorAll("img[data-src]")], hydrate = img => { if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute("data-src"); } };
  if (lazyImgs.length) {
    const armLazy = () => { if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { hydrate(e.target); io.unobserve(e.target); } }), { rootMargin: "120px 0px" }); lazyImgs.forEach(img => io.observe(img)); } else lazyImgs.forEach(hydrate); };
    if (doc.readyState === "complete") requestAnimationFrame(armLazy); else addEventListener("load", () => requestAnimationFrame(armLazy), { once: true });
  }
})();
