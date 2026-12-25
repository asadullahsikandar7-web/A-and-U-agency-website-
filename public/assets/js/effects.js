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

  /* ---------------- Service bucket: falling, throwable tags ---------------- */
  // Uses the Matter.js physics engine (assets/vendor), loaded only when the bucket
  // comes into view. Without JS or with "reduce motion", the tags show as a tidy pile.
  let matterLoading;
  const loadMatter = () => matterLoading || (matterLoading = window.Matter ? Promise.resolve() : new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = "/assets/vendor/matter.min.js"; sc.onload = res; sc.onerror = rej;
    document.head.appendChild(sc);
  }));

  function serviceBucket() {
    $$(".service-bucket").forEach((card) => {
      const stage = $(".bucket-stage", card);
      const pills = stage ? $$(".bucket-pill", stage) : [];
      if (!pills.length || reduced) return;
      const io = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        loadMatter().then(() => bucketPhysics(card, stage, pills)).catch(() => {});
      }, { threshold: 0.3 });
      io.observe(card);
    });
  }

  function bucketPhysics(card, stage, pills) {
    const { Engine, Runner, Bodies, Body, Composite, Constraint, Events, Query } = window.Matter;
    const engine = Engine.create();
    engine.gravity.y = 1.15;
    const world = engine.world;
    card.classList.add("is-physics");

    const copy = $(".bucket-copy", card);
    const wide = () => card.clientWidth >= 760;
    // On narrow cards the tags live below the text; on wide cards they share the card.
    const placeStage = () => {
      stage.style.top = wide() || !copy ? "" : `${copy.offsetTop + copy.offsetHeight + 14}px`;
      card.classList.toggle("bucket-stacked", !wide());
    };
    placeStage();
    let W = stage.clientWidth, H = stage.clientHeight, walls = [];
    const sizes = pills.map((p) => ({ w: p.offsetWidth, h: p.offsetHeight }));

    const buildWalls = () => {
      if (walls.length) Composite.remove(world, walls);
      const t = 400, opt = { isStatic: true, friction: 0.6 };
      walls = [
        Bodies.rectangle(W / 2, H + t / 2, W + t * 2, t, opt),          // floor
        Bodies.rectangle(-t / 2, 0, t, H * 5, opt),                     // left
        Bodies.rectangle(W + t / 2, 0, t, H * 5, opt),                  // right
        Bodies.rectangle(W / 2, -H * 1.5 - t / 2, W + t * 2, t, opt)    // ceiling, far above
      ];
      // On wide cards the headline and button are a solid (invisible) block, so tags never cover
      // them, with a slope on its right so tags slide off instead of standing up against it.
      if (wide() && copy) {
        const right = copy.offsetLeft + copy.offsetWidth + 24, top = copy.offsetTop - 18;
        walls.push(Bodies.rectangle((right - 80) / 2, (top + H) / 2, right + 80, H - top, { ...opt, chamfer: { radius: 24 } }));
        const x1 = right - 4, y1 = top + (H - top) * 0.5, x2 = right + W * 0.08, y2 = H + 4;
        walls.push(Bodies.rectangle((x1 + x2) / 2, (y1 + y2) / 2, Math.hypot(x2 - x1, y2 - y1), 6,
          { ...opt, friction: 0.05, angle: Math.atan2(y2 - y1, x2 - x1) }));
      }
      Composite.add(world, walls);
    };
    buildWalls();

    const spawnX = (w) => (wide() ? W * 0.47 + Math.random() * (W * 0.53 - w) + w / 2 : w / 2 + Math.random() * (W - w));
    const bodies = pills.map((el, i) => {
      const { w, h } = sizes[i];
      const b = Bodies.rectangle(spawnX(w), -80 - Math.random() * 160, w, h, {
        chamfer: { radius: h / 2 }, restitution: 0.3, friction: 0.45, frictionAir: 0.014, density: 0.0018,
        angle: (Math.random() - 0.5) * 0.9
      });
      b.el = el; b.w = w; b.h = h; b.live = false;
      el.style.visibility = "hidden";
      return b;
    });

    const paint = () => {
      for (const b of bodies) if (b.live) {
        b.el.style.transform = `translate(${b.position.x - b.w / 2}px, ${b.position.y - b.h / 2}px) rotate(${b.angle}rad)`;
      }
    };
    Events.on(engine, "afterUpdate", paint);

    // Drop the tags in one after another
    let dropTimers = [];
    const drop = () => {
      dropTimers.forEach(clearTimeout);
      dropTimers = bodies.map((b, i) => setTimeout(() => {
        Body.setPosition(b, { x: spawnX(b.w), y: -60 - Math.random() * 120 });
        Body.setVelocity(b, { x: (Math.random() - 0.5) * 4, y: 2 + Math.random() * 3 });
        Body.setAngle(b, (Math.random() - 0.5) * 0.9);
        Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.06);
        if (!b.live) { Composite.add(world, b); b.live = true; b.el.style.visibility = ""; }
      }, i * 95));
    };

    const runner = Runner.create();
    Runner.run(runner, engine);
    drop();

    // Pause the simulation while the card is off screen
    new IntersectionObserver(([en]) => { runner.enabled = en.isIntersecting; }).observe(card);

    // Drag & throw (mouse, pen or finger). A tap without dragging opens the service.
    const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    let drag = null, startP = null, moved = 0;
    bodies.forEach((b) => {
      const el = b.el;
      el.addEventListener("pointerdown", (e) => {
        if (e.button > 0) return;
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        const p = local(e);
        startP = p; moved = 0;
        drag = Constraint.create({ pointA: p, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, stiffness: 0.14, damping: 0.08, length: 0 });
        Composite.add(world, drag);
        el.classList.add("grabbing");
        card.classList.add("is-grabbing");
      });
      el.addEventListener("pointermove", (e) => {
        if (!drag || drag.bodyB !== b) return;
        const p = local(e);
        drag.pointA = p;
        moved = Math.max(moved, Math.hypot(p.x - startP.x, p.y - startP.y));
      });
      const release = () => {
        if (!drag || drag.bodyB !== b) return;
        Composite.remove(world, drag);
        drag = null;
        el.classList.remove("grabbing");
        card.classList.remove("is-grabbing");
      };
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);
      el.addEventListener("click", (e) => { if (moved > 6) e.preventDefault(); });
      el.addEventListener("dragstart", (e) => e.preventDefault());
    });

    // A quick swipe of the cursor through the pile nudges the tags
    if (finePointer) {
      let last = null;
      card.addEventListener("pointermove", (e) => {
        if (drag || e.pointerType !== "mouse") return;
        const p = local(e);
        if (last) {
          const dx = p.x - last.x, dy = p.y - last.y;
          if (dx * dx + dy * dy > 30) {
            Query.point(bodies.filter((x) => x.live), p).forEach((hit) =>
              Body.applyForce(hit, p, { x: dx * 0.00025 * hit.mass, y: (dy * 0.00025 - 0.0015) * hit.mass }));
          }
        }
        last = p;
      });
      card.addEventListener("pointerleave", () => { last = null; });
    }

    const reset = $(".bucket-reset", card);
    if (reset) reset.addEventListener("click", drop);

    let rt;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        placeStage();
        W = stage.clientWidth; H = stage.clientHeight;
        buildWalls();
        bodies.forEach((b) => {
          if (!b.live) return;
          const x = Math.min(W - b.w / 2, Math.max(b.w / 2, b.position.x));
          Body.setPosition(b, { x, y: Math.min(b.position.y, H - b.h) });
        });
      }, 150);
    });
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
      particleHero(); scrollWords(); spotlight(); hScroll(); stackCards(); serviceBucket();
    });
  });
})();
