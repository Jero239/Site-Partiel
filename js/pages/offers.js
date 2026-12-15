/* ==========================================================================
   FIAMA · Nos offres (le pack et son coffret cadeau)
   Le contenu affiché vient de js/data/products.js (produit « coffret »).
   ========================================================================== */
(function () {
  const p = FIAMA.getProduct("coffret");
  if (!p) return;
  const { pack, gift } = p.contents;
  const icons = { bougie: "assets/icons/bougie.svg", batonnets: "assets/icons/batonnets.svg", liquide: "assets/icons/liquide.svg" };
  const bottleImg = "assets/img/produits/bordeaux-packshot.webp";

  document.querySelector("[data-offer-price]").innerHTML = FIAMA.priceHTML(p);

  const items = (list) => list.map((k, i) => `
          <li style="--i:${i}">
            ${k.key === "bouteille"
              ? `<div class="arch group__bottle"><img src="${bottleImg}" alt="" width="460" height="792" loading="lazy"></div>`
              : `<img src="${icons[k.key]}" alt="" width="64" height="96" loading="lazy">`}
            <div>
              <p class="group__item">${k.qty ? `<span class="group__qty">${k.qty}</span> ` : ""}${k.label}</p>
              <span class="group__detail">${k.draft}</span>
            </div>
          </li>`).join("");

  document.querySelector("[data-offer-contents]").innerHTML = `
    <article class="group group--drink" data-reveal>
      <header class="group__head">
        <p class="group__verb script">pour la table</p>
        <h3>Le pack</h3>
        <p>Les bouteilles à servir et les bougies pour la table.</p>
      </header>
      <ul class="group__kit" role="list">${items(pack)}
      </ul>
    </article>

    <span class="contents__plus" aria-hidden="true">+</span>

    <article class="group group--scent on-deep" data-reveal style="--delay:150ms">
      <header class="group__head">
        <p class="group__verb script">à offrir</p>
        <h3>Le coffret cadeau</h3>
        <p>À part du pack : une bouteille et son diffuseur.</p>
      </header>
      <ul class="group__kit" role="list">${items(gift)}
      </ul>
    </article>`;

  /* Barre d'achat : visible quand le bouton du héros a quitté l'écran */
  const bar = document.querySelector("[data-buybar]");
  const buy = document.querySelector("[data-offer-buy]");
  const footer = document.querySelector(".site-footer");
  if (bar && buy && "IntersectionObserver" in window) {
    let buyVisible = true, footerVisible = false;
    const sync = () => {
      const show = !buyVisible && !footerVisible;
      if (show) bar.hidden = false;
      bar.classList.toggle("is-shown", show);
    };
    new IntersectionObserver(([e]) => { buyVisible = e.isIntersecting || e.boundingClientRect.top > 0; sync(); }).observe(buy);
    if (footer) new IntersectionObserver(([e]) => { footerVisible = e.isIntersecting; sync(); }).observe(footer);
  }
})();
