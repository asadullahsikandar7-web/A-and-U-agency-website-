/* =========================================================
   EFFECTS — animations & interactive graphics.
   Loaded after main.js on every page. Everything here is optional
   decoration: if this file is removed, the site still works.

   Respects "reduce motion" settings, and skips cursor/tilt/magnetic
   effects on touch devices.
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------------- Preloader ---------------- */
  // Full intro on the first page of a visit; a quick fade on later pages.
  function preloader() {
    const el = $(".preloader");
    if (!el) return;
    const first = !sessionStorage.getItem("spikeora-visited");
    sessionStorage.setItem("spikeora-visited", "1");
    if (reduced || !first) el.classList.add("quick");
    const minTime = reduced || !first ? 0 : 900;
    const t0 = performance.now();
    const done = () => {
      const wait = Math.max(0, minTime - (performance.now() - t0));
      setTimeout(() => {
        el.classList.add("hide");
        document.documentElement.classList.add("loaded");
        setTimeout(() => el.remove(), 700);
      }, wait);
    };
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    setTimeout(done, 3500); // never block the page for long
  }

  /* ---------------- Scroll progress + smart header ---------------- */
  function scrollUI() {
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);
    const header = $(".site-header");
    let lastY = window.scrollY, ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      if (header && !document.body.classList.contains("no-scroll")) {
        const y = window.scrollY;
        header.classList.toggle("header-hidden", y > lastY && y > 300);
        lastY = y;
      }
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------------- Custom cursor ---------------- */
  function cursor() {
    if (!finePointer || reduced) return;
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    document.body.append(dot, ring);
    document.documentElement.classList.add("has-cursor");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      document.documentElement.classList.add("cursor-on");
      dot.style.transform = `translate(${mx}px, ${my}px)`;
    }, { passive: true });
    const loop = () => {
      rx = lerp(rx, mx, 0.18); ry = lerp(ry, my, 0.18);
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    const interactive = "a, button, label, input, select, textarea, .service-card, .project-card";
    document.addEventListener("mouseover", (e) => ring.classList.toggle("hover", !!e.target.closest(interactive)));
    document.addEventListener("mousedown", () => ring.classList.add("down"));
    document.addEventListener("mouseup", () => ring.classList.remove("down"));
    document.addEventListener("mouseleave", () => { dot.style.opacity = ring.style.opacity = "0"; });
    document.addEventListener("mouseenter", () => { dot.style.opacity = ring.style.opacity = ""; });
  }

  /* ---------------- Headline word reveal ---------------- */
  // Wraps each word of page titles in spans that rise into view one after another.
  function splitHeadings() {
    if (reduced) return;
    let delay = 0;
    const wrap = (node, grad) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const outer = document.createElement("span");
            outer.className = "word";
            const inner = document.createElement("span");
            inner.textContent = part;
            if (grad) inner.className = "grad-text";
            inner.style.setProperty("--wd", `${delay}ms`);
            delay += 70;
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && !child.matches("svg, img, br")) {
          const isGrad = child.classList.contains("grad-text");
          if (isGrad) child.classList.remove("grad-text"), child.classList.add("grad-host");
          wrap(child, grad || isGrad);
        }
      });
    };
    $$(".hero h1, .page-hero h1").forEach((h) => {
      delay = 150;
      // A gradient on the heading itself can't paint through moving word spans: move it onto each word.
      const gradHeading = h.classList.contains("grad-text");
      if (gradHeading) h.classList.remove("grad-text"), h.classList.add("grad-host");
      wrap(h, gradHeading);
      h.classList.add("words-split");
      requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add("in")));
    });
  }

  /* ---------------- 3D tilt + glare on cards ---------------- */
  function tilt() {
    if (!finePointer || reduced) return;
    const sel = ".project-card, .team-card, .glass-card.big";
    $$(sel).forEach((card) => {
      if (card.closest(".hero-visual")) return;
      card.classList.add("tilt");
      const glare = document.createElement("span");
      glare.className = "glare";
      card.appendChild(glare);
      let frame;
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-4px)`;
          glare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.16), transparent 55%)`;
        });
      });
      card.addEventListener("mouseleave", () => {
        cancelAnimationFrame(frame);
        card.style.transform = "";
        glare.style.background = "";
      });
    });
  }

  /* ---------------- Magnetic buttons ---------------- */
  function magnetic() {
    if (!finePointer || reduced) return;
    $$(".btn-primary, .circle-btn, .spin-badge, .socials a, .orb-btn").forEach((el) => {
      el.classList.add("magnetic");
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        el.style.translate = `${x * 0.25}px ${y * 0.35}px`;
      });
      el.addEventListener("mouseleave", () => { el.style.translate = ""; });
    });
  }

  /* ---------------- Hero parallax ---------------- */
  function heroParallax() {
    if (!finePointer || reduced) return;
    const hero = $(".hero");
    if (!hero) return;
    const layers = $$("[data-depth]", hero);
    let tx = 0, ty = 0, cx = 0, cy = 0;
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
    });
    hero.addEventListener("mouseleave", () => { tx = ty = 0; });
    const loop = () => {
      cx = lerp(cx, tx, 0.08); cy = lerp(cy, ty, 0.08);
      layers.forEach((l) => {
        const d = Number(l.dataset.depth) || 10;
        l.style.translate = `${cx * d}px ${cy * d}px`;
      });
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------------- Signature hero: particle morph ---------------- */
  // Thousands of particles form "Spikeora", then morph into </>, AI and UX.
  // They scatter away from the cursor (or finger) and drift back. Click to morph.
  function particleHero() {
    const canvas = $(".morph-canvas");
    if (!canvas) return;
    const stage = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const label = $("[data-morph-label]");
    const SHAPES = [
      { text: "Spikeora", label: "Spikeora" },
      { text: "</>", label: "Development" },
      { text: "AI", label: "Artificial Intelligence" },
      { text: "UX", label: "UI/UX & Design" }
    ];
    const COLORS = ["#8B5CF6", "#9B7BF8", "#A78BFA", "#7C8CF8", "#60A5FA", "#3B82F6", "#2563EB"];
    let W = 0, H = 0, dpr = 1, shapes = [], parts = [], current = 0, running = false, visible = true, timer;
    const mouse = { x: -1e4, y: -1e4 };

    const sample = (text) => {
      const off = document.createElement("canvas");
      off.width = W; off.height = H;
      const o = off.getContext("2d", { willReadFrequently: true });
      let size = H * 0.72;
      o.font = `700 ${size}px "Space Grotesk", system-ui, sans-serif`;
      const w = o.measureText(text).width;
      if (w > W * 0.9) { size *= (W * 0.9) / w; o.font = `700 ${size}px "Space Grotesk", system-ui, sans-serif`; }
      o.textAlign = "center"; o.textBaseline = "middle"; o.fillStyle = "#fff";
      o.fillText(text, W / 2, H / 2 + size * 0.03);
      const data = o.getImageData(0, 0, W, H).data;
      const gap = W < 420 ? 4 : 5;
      const pts = [];
      for (let y = 0; y < H; y += gap) for (let x = 0; x < W; x += gap) {
        if (data[(y * W + x) * 4 + 3] > 140) pts.push([x, y]);
      }
      for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
      return pts;
    };

    const setTargets = (idx, burst) => {
      const pts = shapes[idx];
      parts.forEach((p, i) => {
        const t = pts[i % pts.length];
        p.tx = t[0] + (Math.random() - 0.5) * 1.2;
        p.ty = t[1] + (Math.random() - 0.5) * 1.2;
        if (burst) { const a = Math.random() * Math.PI * 2, f = 2 + Math.random() * 7; p.vx += Math.cos(a) * f; p.vy += Math.sin(a) * f; }
      });
      if (label) {
        label.classList.add("swap");
        setTimeout(() => { label.textContent = SHAPES[idx].label; label.classList.remove("swap"); }, 250);
      }
    };

    const build = () => {
      const r = stage.getBoundingClientRect();
      W = Math.max(200, Math.round(r.width)); H = Math.max(200, Math.round(r.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      shapes = SHAPES.map((s) => sample(s.text));
      const n = Math.min(W < 420 ? 1300 : 2600, Math.max(...shapes.map((s) => s.length)));
      while (parts.length < n) parts.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: 0, ty: 0,
        k: 0.018 + Math.random() * 0.03, s: Math.random() < 0.12 ? 2.4 : 1.6, c: 0, seed: Math.random() * 1000, white: Math.random() < 0.06 });
      parts.length = n;
      setTargets(current, false);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const buckets = COLORS.map(() => []);
      const whites = [];
      for (const p of parts) {
        if (!reduced) {
          const dx = p.tx - p.x, dy = p.ty - p.y;
          p.vx = (p.vx + dx * p.k) * 0.86;
          p.vy = (p.vy + dy * p.k) * 0.86;
          const mx = p.x - mouse.x, my = p.y - mouse.y, d2 = mx * mx + my * my;
          if (d2 < 9000) { const d = Math.sqrt(d2) || 1, f = (1 - d / 95) * 5; p.vx += (mx / d) * f; p.vy += (my / d) * f; }
          p.x += p.vx + Math.sin(t * 0.0012 + p.seed) * 0.12;
          p.y += p.vy + Math.cos(t * 0.0011 + p.seed) * 0.12;
        } else { p.x = p.tx; p.y = p.ty; }
        if (p.white) whites.push(p);
        else buckets[Math.min(COLORS.length - 1, Math.max(0, Math.floor((p.x / W) * COLORS.length)))].push(p);
      }
      buckets.forEach((b, i) => { ctx.fillStyle = COLORS[i]; for (const p of b) ctx.fillRect(p.x, p.y, p.s, p.s); });
      ctx.fillStyle = "rgba(248,250,252,.9)";
      for (const p of whites) ctx.fillRect(p.x, p.y, p.s, p.s);
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (t) => {
      if (!running) return;
      draw(t);
      requestAnimationFrame(loop);
    };
    const start = () => { if (!running && visible && !document.hidden && !reduced) { running = true; requestAnimationFrame(loop); } };
    const stop = () => { running = false; };
    const next = () => { current = (current + 1) % SHAPES.length; setTargets(current, true); };
    const cycle = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => { if (running) next(); }, 4200); };

    stage.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    stage.addEventListener("pointerleave", () => { mouse.x = mouse.y = -1e4; });
    stage.addEventListener("click", () => { if (!reduced) { next(); cycle(); } });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }).observe(stage);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 200); });

    const fontReady = document.fonts && document.fonts.load ? document.fonts.load('700 100px "Space Grotesk"') : Promise.resolve();
    Promise.race([fontReady, new Promise((r) => setTimeout(r, 1500))]).then(() => {
      build();
      stage.classList.add("ready");
      if (reduced) draw(0); else { start(); cycle(); }
    });
  }

  /* ---------------- Words that light up as you scroll ---------------- */
  function scrollWords() {
    $$("[data-scroll-words]").forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map((w) => `<span class="sw">${w.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`).join(" ");
      const spans = $$(".sw", el);
      if (reduced) { spans.forEach((sp) => sp.classList.add("on")); return; }
      const update = () => {
        const r = el.getBoundingClientRect();
        const startY = innerHeight * 0.85, endY = innerHeight * 0.3;
        const p = Math.min(1, Math.max(0, (startY - r.top) / (startY - endY + r.height * 0.5)));
        const n = Math.round(p * spans.length);
        spans.forEach((sp, i) => sp.classList.toggle("on", i < n));
      };
      window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
      update();
    });
  }

  /* ---------------- Cursor spotlight on cards ---------------- */
  // One listener for the whole page, so cards added later (filters, search) work too.
  function spotlight() {
    if (!finePointer) return;
    const SEL = ".spot, .service-card, .feature, .price-card, .stat, .team-card, .process-step, .info-card, .project-card, .next-steps li, .widget, .item-card, .result-block, .sibling-link, .calc-box, .form-card, .case-meta, .hpanel";
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(SEL);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* ---------------- Pinned horizontal scroll (process) ---------------- */
  function hScroll() {
    const sec = $("[data-hscroll]");
    if (!sec) return;
    const track = $(".hscroll-track", sec), viewport = $(".hscroll-viewport", sec), bar = $(".hscroll-progress i", sec);
    const wide = matchMedia("(min-width: 900px)");
    let dist = 0;
    const update = () => {
      if (!sec.classList.contains("is-pinned")) return;
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${p})`;
    };
    const setup = () => {
      if (!wide.matches || reduced) {
        sec.classList.remove("is-pinned"); sec.style.height = ""; track.style.transform = "";
        return;
      }
      sec.classList.add("is-pinned");
      dist = Math.max(0, track.scrollWidth - viewport.clientWidth);
      sec.style.height = `${innerHeight + dist}px`;
      update();
    };
    window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    window.addEventListener("resize", setup);
    setup();
    window.addEventListener("load", setup);
  }

  /* ---------------- Stacking case-study cards ---------------- */
  function stackCards() {
    const cards = $$(".stack-card");
    if (!cards.length || reduced) return;
    const update = () => {
      cards.forEach((c, i) => {
        const nextCard = cards[i + 1], inner = c.firstElementChild;
        if (!nextCard) return;
        const top = parseFloat(getComputedStyle(c).top) || 0;
        const p = Math.min(1, Math.max(0, 1 - (nextCard.getBoundingClientRect().top - top) / (innerHeight * 0.8)));
        inner.style.transform = `scale(${1 - p * 0.06})`;
        inner.style.filter = `brightness(${1 - p * 0.4})`;
      });
    };
    window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  }

  /* ---------------- Re-run reveal for late content ---------------- */
  // Some content (search results, filters) is added after load; make sure it is visible.
  function revealFallback() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.1 });
    $$(".img-reveal, .section-head, .eyebrow").forEach((el) => io.observe(el));
  }

  preloader();
  document.addEventListener("DOMContentLoaded", () => {
    scrollUI();
    cursor();
    splitHeadings();
    // Wait a tick so main.js has rendered cards from data.js
    requestAnimationFrame(() => {
      tilt(); magnetic(); heroParallax(); revealFallback();
      particleHero(); scrollWords(); spotlight(); hScroll(); stackCards();
    });
  });
})();
