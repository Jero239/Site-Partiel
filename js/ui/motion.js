/* ==========================================================================
   FIAMA · Mouvement
   [data-reveal]         apparition au défilement (une fois)
   [data-split]          titre découpé en lignes qui montent
   [data-scrub-words]    texte qui s'allume mot à mot selon le défilement
   [data-parallax="0.1"] léger décalage vertical selon le défilement
   FIAMA.bubbles(canvas) bulles qui montent (héros)
   Tout est désactivé si l'utilisateur demande moins d'animations.
   ========================================================================== */
window.FIAMA = window.FIAMA || {};

(function () {
  const root = document.documentElement;
  const motionOK = root.classList.contains("motion-ok");

  /* --- Découpage des titres en lignes --- */
  function splitLines(el) {
    const text = el.dataset.text || el.textContent.trim().replace(/\s+/g, " ");
    el.dataset.text = text;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map((w) => `<span class="split-w" aria-hidden="true">${w}</span>`).join(" ");
    const lines = [];
    let top = null;
    el.querySelectorAll(".split-w").forEach((w) => {
      if (w.offsetTop !== top) { top = w.offsetTop; lines.push([]); }
      lines[lines.length - 1].push(w.textContent);
    });
    el.classList.add("is-split");
    el.innerHTML = lines
      .map((ws, i) => `<span class="split-line" aria-hidden="true" style="--line:${i}"><span>${ws.join(" ")}</span></span>`)
      .join("");
  }
  const splitEls = [...document.querySelectorAll("[data-split]")];
  const doSplit = () => splitEls.forEach(splitLines);
  if (motionOK && splitEls.length) {
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(doSplit);
    let w = innerWidth, t;
    addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(() => { if (innerWidth !== w) { w = innerWidth; doSplit(); } }, 200);
    });
  }

  /* --- Apparitions --- */
  const revealEls = document.querySelectorAll("[data-reveal], [data-split]");
  if (!motionOK || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        // attendre la police pour que le découpage soit fait avant d'animer
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(() =>
          requestAnimationFrame(() => e.target.classList.add("is-in")));
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  }

  /* --- Mots qui s'allument --- */
  const scrubEls = [...document.querySelectorAll("[data-scrub-words]")];
  scrubEls.forEach((el) => {
    const text = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(" ");
  });

  /* --- Parallaxe --- */
  const parallaxEls = [...document.querySelectorAll("[data-parallax]")];

  /* Une seule boucle de défilement pour tout le site */
  const scrollTasks = [];
  FIAMA.onScrollFrame = (fn) => { scrollTasks.push(fn); fn(); };

  if (motionOK) {
    if (scrubEls.length) {
      FIAMA.onScrollFrame(() => {
        const vh = innerHeight;
        scrubEls.forEach((el) => {
          const r = el.getBoundingClientRect();
          // progression de 0 (bas de l'écran) à 1 (milieu haut)
          const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
          const words = el.children;
          const lit = Math.round(p * words.length);
          for (let i = 0; i < words.length; i++) words[i].classList.toggle("is-lit", i < lit);
        });
      });
    }
    if (parallaxEls.length) {
      FIAMA.onScrollFrame(() => {
        const vh = innerHeight;
        parallaxEls.forEach((el) => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          const center = r.top + r.height / 2 - vh / 2;
          el.style.setProperty("--py", `${(-center * Number(el.dataset.parallax || 0.1)).toFixed(1)}px`);
        });
      });
    }
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { scrollTasks.forEach((fn) => fn()); ticking = false; });
    }, { passive: true });
    addEventListener("resize", () => scrollTasks.forEach((fn) => fn()));
  } else {
    scrubEls.forEach((el) => [...el.children].forEach((w) => w.classList.add("is-lit")));
  }

  /* --- Bulles (canvas) : légères, en pause hors écran --- */
  FIAMA.bubbles = (canvas, { count = 38, color = "247,241,230" } = {}) => {
    if (!motionOK || !canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, dpr, raf = null, visible = false;
    const rand = (a, b) => a + Math.random() * (b - a);
    const make = (initial) => ({
      x: rand(0, 1), y: initial ? rand(0, 1) : rand(1, 1.15),
      r: rand(0.8, 3.4), v: rand(0.0007, 0.0022),
      drift: rand(0, Math.PI * 2), a: rand(0.25, 0.75),
    });
    const bubbles = Array.from({ length: count }, () => make(true));
    const resize = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const b of bubbles) {
        b.y -= b.v * (1 + b.r * 0.25);
        if (b.y < -0.05) Object.assign(b, make(false));
        const x = b.x * w + Math.sin(t / 900 + b.drift) * 6;
        ctx.beginPath();
        ctx.arc(x, b.y * h, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${color},${b.a})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.fillStyle = `rgba(${color},${b.a * 0.18})`;
        ctx.fill();
      }
      raf = visible ? requestAnimationFrame(frame) : null;
    };
    resize();
    addEventListener("resize", resize);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    }).observe(canvas);
    document.addEventListener("visibilitychange", () => {
      visible = !document.hidden;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
  };
})();
