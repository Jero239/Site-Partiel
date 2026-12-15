/* ==========================================================================
   FIAMA · Accueil
   ========================================================================== */
(function () {
  const motionOK = document.documentElement.classList.contains("motion-ok");

  /* Bulles dans l'arche du héros */
  FIAMA.bubbles(document.querySelector(".hero__bubbles"));

  /* --- Une bouteille, deux vies : l'image suit l'étape lue --- */
  const stage = document.querySelector("[data-lives-stage]");
  const steps = [...document.querySelectorAll(".lives__step")];
  if (stage && steps.length) {
    const setStep = (i) => {
      steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
      stage.querySelectorAll("img").forEach((img) => img.classList.toggle("is-active", Number(img.dataset.life) === i));
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setStep(Number(e.target.dataset.step)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));

    /* Teinte du verre : remplace les photos bordeaux / clair */
    const files = ["packshot", "col-diffuseur", "diffuseur-seul"];
    const inline = ["relief", "bouchons", "diffuseur-seul"];
    document.querySelectorAll("[data-tint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tint = btn.dataset.tint;
        document.querySelectorAll("[data-tint]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        const swap = (img, name) => {
          const src = `assets/img/produits/${tint}-${name}.webp`;
          if (!motionOK) { img.src = src; return; }
          const pre = new Image();
          pre.onload = () => {
            img.animate([{ filter: "blur(0)" }, { filter: "blur(6px)", opacity: 0.6 }, { filter: "blur(0)" }], { duration: 500, easing: "ease-out" });
            setTimeout(() => (img.src = src), 180);
          };
          pre.src = src;
        };
        stage.querySelectorAll("img").forEach((img) => swap(img, files[img.dataset.life]));
        document.querySelectorAll(".lives__inline").forEach((img, i) => swap(img, inline[i]));
      });
    });
  }

  /* --- Moments : défilement horizontal (flèches, glisser à la souris) --- */
  const track = document.querySelector("[data-track]");
  if (track) {
    const prev = document.querySelector("[data-track-prev]");
    const next = document.querySelector("[data-track-next]");
    const stepSize = () => track.querySelector(".moment").getBoundingClientRect().width * 1.1;
    const behavior = motionOK ? "smooth" : "auto";
    prev.addEventListener("click", () => track.scrollBy({ left: -stepSize(), behavior }));
    next.addEventListener("click", () => track.scrollBy({ left: stepSize(), behavior }));
    const updateButtons = () => {
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
    };
    track.addEventListener("scroll", updateButtons, { passive: true });
    updateButtons();

    // glisser avec la souris (le tactile utilise le défilement natif)
    let startX = 0, startScroll = 0, dragging = false, moved = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      dragging = true; moved = false;
      startX = e.clientX; startScroll = track.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add("is-dragging"); }
      track.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      track.classList.remove("is-dragging");
      if (moved) {
        // se recaler sur la photo la plus proche
        const w = stepSize() / 1.1;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        track.scrollTo({ left: Math.round(track.scrollLeft / (w + gap)) * (w + gap), behavior });
      }
    });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); next.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev.click(); }
    });
  }
})();

/* Boucle muette du stand de Noël : lecture auto quand elle est visible,
   jamais si l'utilisateur réduit les animations, bouton lecture / pause. */
(() => {
  const video = document.querySelector("[data-loop-video]");
  const btn = document.querySelector("[data-loop-toggle]");
  if (!video || !btn) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let userPaused = reduce;
  const sync = () => {
    const playing = !video.paused;
    btn.textContent = playing ? "Mettre en pause" : "Lire l’animation";
    btn.setAttribute("aria-pressed", String(playing));
  };
  video.addEventListener("play", sync);
  video.addEventListener("pause", sync);
  btn.addEventListener("click", () => {
    if (video.paused) { userPaused = false; video.play().catch(() => {}); }
    else { userPaused = true; video.pause(); }
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) video.play().catch(() => {});
      else if (!e.isIntersecting) video.pause();
    }, { threshold: 0.35 }).observe(video);
  }
  sync();
})();
