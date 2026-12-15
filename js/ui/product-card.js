/* ==========================================================================
   FIAMA · Présentation d'un produit (accueil et boutique)
   Usage : <div data-product="verre-bordeaux" data-variant="row"></div>
   Au survol, la photo laisse place à la « seconde vie » de la bouteille.
   ========================================================================== */
window.FIAMA = window.FIAMA || {};

(function () {
  const price = FIAMA.formatPrice;

  FIAMA.productHTML = (p, { variant = "card", headingLevel = 3 } = {}) => {
    const h = `h${headingLevel}`;
    const href = p.link || `produit.html?id=${p.id}`;
    const qtyId = `qty-${p.id}-${variant}`;
    return `
      <article class="pcard pcard--${variant} pcard--${p.tone}">
        <a class="pcard__media" href="${href}" tabindex="-1" aria-hidden="true">
          <div class="arch">
            <img src="${p.image}" alt="" width="460" height="792" loading="lazy">
            <img class="pcard__alt" src="${p.imageHover}" alt="" width="358" height="592" loading="lazy">
          </div>
          <span class="pcard__hint script">${p.type === "coffret" ? "Avec son coffret cadeau" : "Puis, un diffuseur"}</span>
        </a>
        <div class="pcard__body">
          <${h} class="pcard__title"><a href="${href}">${p.fullName}</a></${h}>
          ${variant === "row"
            ? p.description.map((d) => `<p class="pcard__desc">${d}</p>`).join("")
            : `<p class="pcard__short">${p.short}</p>`}
          <div class="pcard__price">${FIAMA.priceHTML(p)}</div>
          <div class="buy">
            ${FIAMA.stepperHTML({ value: 1, label: `Quantité de ${p.fullName}` }).replace("data-stepper", `data-stepper id="${qtyId}"`)}
            <button class="btn" type="button" data-add-to-cart="${p.id}" data-qty-from="#${qtyId}">
              <span class="btn__label">Ajouter au panier</span><span class="btn__done">Ajouté</span>
            </button>
          </div>
          <a class="link pcard__more" href="${href}">${p.type === "coffret" ? "Voir le détail de l’offre" : "Voir la fiche produit"}</a>
        </div>
      </article>`;
  };

  document.querySelectorAll("[data-product]").forEach((slot) => {
    const p = FIAMA.getProduct(slot.dataset.product);
    if (!p) return;
    slot.outerHTML = FIAMA.productHTML(p, {
      variant: slot.dataset.variant || "card",
      headingLevel: Number(slot.dataset.level || 3),
    });
  });
})();
