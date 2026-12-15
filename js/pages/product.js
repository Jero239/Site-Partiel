/* ==========================================================================
   FIAMA · Fiche produit (produit.html?id=verre-bordeaux)
   ========================================================================== */
(function () {
  const main = document.querySelector("[data-product-page]");
  const id = new URLSearchParams(location.search).get("id") || "verre-bordeaux";
  const p = FIAMA.getProduct(id);

  // Le coffret a sa propre page de présentation
  if (p && p.type === "coffret") { location.replace("offres.html"); return; }

  if (!p) {
    main.innerHTML = `
      <section class="missing wrap">
        <h1>Ce produit n’existe pas.</h1>
        <p class="lede">Le lien est peut-être incomplet. Tous les produits sont dans la boutique.</p>
        <a class="btn" href="boutique.html">Voir la boutique</a>
      </section>`;
    return;
  }

  document.title = `${p.fullName}, fiama eau pétillante`;
  const other = FIAMA.products.find((x) => x.type === "bouteille" && x.id !== p.id);
  const specs = p.specs
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v == null ? '<span class="draft">À compléter</span>' : v}</dd></div>`)
    .join("");

  main.innerHTML = `
    <div class="product wrap">
      <div class="gallery">
        <div class="gallery__main" data-reveal="arch">
          <div class="arch"><img src="${p.gallery[0][0]}" alt="${p.gallery[0][1]}" width="460" height="792" data-main-img></div>
        </div>
        <ul class="gallery__thumbs" role="list" aria-label="Autres photos">
          ${p.gallery.map(([src, alt], i) => `
            <li><button type="button" data-thumb="${i}" aria-current="${i === 0}" aria-label="Afficher : ${alt}">
              <img src="${src}" alt="" width="80" height="106" loading="lazy">
            </button></li>`).join("")}
        </ul>
      </div>

      <div class="product__info">
        <p class="crumbs"><a href="boutique.html">Boutique</a> / ${p.name}</p>
        <h1 data-split>${p.fullName}</h1>
        <div class="product__price">${FIAMA.priceHTML(p)}</div>
        <p class="product__lede">${p.short}</p>
        <div class="buy">
          ${FIAMA.stepperHTML({ value: 1, label: `Quantité de ${p.fullName}` }).replace("data-stepper", 'data-stepper id="qty-fiche"')}
          <button class="btn" type="button" data-add-to-cart="${p.id}" data-qty-from="#qty-fiche">
            <span class="btn__label">Ajouter au panier</span><span class="btn__done">Ajouté</span>
          </button>
        </div>

        <div class="accordion">
          <details open>
            <summary>Description</summary>
            <div class="accordion__body">${p.description.map((d) => `<p>${d}</p>`).join("")}</div>
          </details>
          <details>
            <summary>Caractéristiques</summary>
            <div class="accordion__body"><dl class="specs">${specs}</dl></div>
          </details>
          <details>
            <summary>La seconde vie</summary>
            <div class="accordion__body">
              <p>Une fois vide, changez le bouchon eau pétillante pour le bouchon diffuseur, ajoutez des bâtonnets et du liquide parfumé : la bouteille devient diffuseur de parfum.</p>
              <p><a class="link" href="offres.html">Le coffret cadeau contient le diffuseur</a></p>
            </div>
          </details>
        </div>

        ${other ? `
        <a class="product__other" href="produit.html?id=${other.id}">
          <img src="${other.image}" alt="" width="64" height="85" loading="lazy">
          <div><strong>${other.fullName}</strong><span>Voir l’autre teinte de verre</span></div>
        </a>` : ""}
      </div>
    </div>

    <section class="upsell on-brand" aria-labelledby="upsell-titre">
      <div class="wrap upsell__inner">
        <div>
          <h2 id="upsell-titre" data-reveal>Un pack de quatre bouteilles et deux bougies, et son coffret cadeau.</h2>
          <p data-reveal>Dans le coffret, à part : une bouteille, des bâtonnets diffuseurs et du liquide parfumé pour sa seconde vie.</p>
        </div>
        <a class="btn btn--light" href="offres.html" data-reveal>Découvrir l’offre</a>
      </div>
    </section>`;

  /* --- Galerie --- */
  const mainImg = main.querySelector("[data-main-img]");
  const thumbs = [...main.querySelectorAll("[data-thumb]")];
  const show = (i) => {
    const [src, alt] = p.gallery[i];
    thumbs.forEach((t, k) => t.setAttribute("aria-current", String(k === i)));
    if (mainImg.getAttribute("src") === src) return;
    mainImg.classList.add("is-leaving");
    const pre = new Image();
    pre.onload = () => setTimeout(() => {
      mainImg.src = src; mainImg.alt = alt;
      mainImg.classList.remove("is-leaving");
    }, document.documentElement.classList.contains("motion-ok") ? 220 : 0);
    pre.src = src;
  };
  thumbs.forEach((t) => t.addEventListener("click", () => show(Number(t.dataset.thumb))));
  // flèches gauche/droite dans la liste des vignettes
  main.querySelector(".gallery__thumbs").addEventListener("keydown", (e) => {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const cur = thumbs.findIndex((t) => t.getAttribute("aria-current") === "true");
    const next = (cur + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + thumbs.length) % thumbs.length;
    thumbs[next].focus(); show(next);
  });
})();
