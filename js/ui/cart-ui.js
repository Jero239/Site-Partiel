/* ==========================================================================
   FIAMA · Affichage du panier
   - boutons [data-add-to-cart="id"] partout sur le site
   - sélecteurs de quantité [data-stepper]
   - panneau latéral + page panier.html (même rendu, via renderCart)
   ========================================================================== */
window.FIAMA = window.FIAMA || {};

(function () {
  const cart = FIAMA.cart;
  const price = FIAMA.formatPrice;
  const reduceMotion = () => !document.documentElement.classList.contains("motion-ok");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* --- Prix (ou « Prix à définir » quand il manque aux documents) --- */
  FIAMA.priceHTML = (p) => p.price == null
    ? `<p class="price">Prix à définir</p><span class="draft">Absent des documents</span>`
    : `<p class="price">${price(p.price)}<small>${p.volume}</small></p>${p.priceDraft ? '<span class="draft">Prix provisoire</span>' : ""}`;

  /* --- Sélecteur de quantité générique --- */
  FIAMA.stepperHTML = ({ value = 1, min = 1, label = "Quantité", lineId = "", small = false } = {}) => `
    <div class="stepper${small ? " stepper--s" : ""}" data-stepper data-min="${min}"${lineId ? ` data-line-id="${lineId}"` : ""}>
      <button type="button" data-step="-1" aria-label="Retirer une unité"${value <= min ? " disabled" : ""}>−</button>
      <input type="number" inputmode="numeric" min="${min}" max="99" value="${value}" aria-label="${esc(label)}">
      <button type="button" data-step="1" aria-label="Ajouter une unité"${value >= 99 ? " disabled" : ""}>+</button>
    </div>`;

  function readStepper(st) {
    const input = st.querySelector("input");
    const min = Number(st.dataset.min || 1);
    const v = Math.min(99, Math.max(min, Math.floor(Number(input.value) || min)));
    input.value = v;
    st.querySelector('[data-step="-1"]').disabled = v <= min;
    st.querySelector('[data-step="1"]').disabled = v >= 99;
    return v;
  }

  document.addEventListener("click", (e) => {
    const step = e.target.closest("[data-step]");
    if (!step) return;
    const st = step.closest("[data-stepper]");
    const input = st.querySelector("input");
    input.value = Number(input.value) + Number(step.dataset.step);
    const v = readStepper(st);
    if (st.dataset.lineId) cart.setQty(st.dataset.lineId, v);
  });
  document.addEventListener("change", (e) => {
    const st = e.target.closest("[data-stepper]");
    if (!st) return;
    const v = readStepper(st);
    if (st.dataset.lineId) cart.setQty(st.dataset.lineId, v);
  });

  /* --- Ajout au panier --- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-to-cart]");
    if (!btn) return;
    const id = btn.dataset.addToCart;
    const st = btn.dataset.qtyFrom ? document.querySelector(btn.dataset.qtyFrom) : null;
    const qty = st ? readStepper(st) : 1;
    const product = FIAMA.getProduct(id);
    if (!product) return;
    cart.add(id, qty);
    flyToCart(btn);
    btn.classList.add("is-added");
    clearTimeout(btn._t);
    btn._t = setTimeout(() => btn.classList.remove("is-added"), 1800);
    FIAMA.toast(`${product.fullName} ajouté au panier (${qty}).`, { label: "Voir le panier", run: () => FIAMA.openPanel("panier") });
  });

  /* Une petite bulle dorée part du bouton et rejoint l'icône du panier */
  function flyToCart(from) {
    const target = document.querySelector(".site-header [data-cart-count]");
    if (!target || reduceMotion()) return;
    const a = from.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "fly-dot";
    dot.style.left = `${a.left + a.width / 2}px`;
    dot.style.top = `${a.top + a.height / 2}px`;
    document.body.append(dot);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    document.querySelector(".site-header")?.classList.remove("is-hidden");
    dot.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(1.25)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.5)`, opacity: 0.2 },
      ],
      { duration: 750, easing: "cubic-bezier(.5,0,.3,1)" }
    ).finished.then(() => dot.remove());
  }

  /* --- Rendu d'une liste de lignes (panneau ou page) --- */
  FIAMA.renderCartLines = (container, { highlight } = {}) => {
    const lines = cart.lines();
    if (!lines.length) {
      container.innerHTML = `
        <div class="cart-empty">
          <p>Votre panier est vide.</p>
          <a class="btn" href="boutique.html">Voir la boutique</a>
        </div>`;
      return;
    }
    container.innerHTML = lines.map(({ id, qty, product: p, lineTotal }) => `
      <article class="cart-line${id === highlight ? " is-new" : ""}" data-line="${id}">
        <img class="cart-line__img" src="${p.image}" alt="" width="72" height="96" loading="lazy">
        <div>
          <a class="cart-line__name" href="${p.link || `produit.html?id=${id}`}">${esc(p.fullName)}</a>
          <p class="cart-line__meta">${esc(p.volume)}${p.price == null ? "" : `, ${price(p.price)} l’unité`}</p>
        </div>
        <div class="cart-line__total">${lineTotal == null ? '<span class="draft">À définir</span>' : price(lineTotal)}</div>
        <div class="cart-line__controls">
          ${FIAMA.stepperHTML({ value: qty, lineId: id, small: true, label: `Quantité de ${p.fullName}` })}
          <button class="cart-line__remove" type="button" data-remove="${id}">Retirer</button>
        </div>
      </article>`).join("");
  };

  FIAMA.renderCartSummary = (container, { withCheckout = true } = {}) => {
    const t = cart.totals();
    if (!t.count) { container.hidden = true; return; }
    container.hidden = false;
    // articles sans prix : le total ne les compte pas et le dit
    const amount = !t.unpriced ? price(t.subtotal)
      : t.subtotal ? `${price(t.subtotal)} + à définir` : "À définir";
    const total = !t.unpriced ? price(t.subtotal + t.shipping) : amount;
    container.innerHTML = `
      <div class="cart-sum"><span>Sous-total</span><strong>${amount}</strong></div>
      <div class="cart-sum"><span>Livraison</span><span>${t.shipping ? price(t.shipping) : "Offerte"}</span></div>
      ${t.shipping ? `<p class="cart-note">Plus que ${price(FIAMA.config.freeShippingFrom - t.subtotal)} pour la livraison offerte.</p>` : ""}
      <div class="cart-sum cart-sum--total"><span>Total</span><span>${total}</span></div>
      ${t.unpriced ? `<p class="cart-note"><span class="draft">Prix à définir</span> ${t.unpriced > 1 ? `${t.unpriced} articles n’ont` : "1 article n’a"} pas encore de prix : ${t.unpriced > 1 ? "ils ne sont" : "il n’est"} pas compté${t.unpriced > 1 ? "s" : ""} dans le total.</p>` : ""}
      ${t.hasDraftPrice ? '<p class="cart-note">Les prix affichés sont provisoires (fourchette du brief : 0,80 à 1,50 € la bouteille de 75 cl).</p>' : ""}
      ${withCheckout ? '<a class="btn btn--block" href="panier.html">Passer commande</a>' : ""}`;
  };

  /* Retrait avec animation + possibilité d'annuler */
  document.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-remove]");
    if (!rm) return;
    const id = rm.dataset.remove;
    const lineEl = rm.closest(".cart-line");
    const go = () => cart.remove(id);
    if (lineEl && !reduceMotion()) { lineEl.classList.add("is-removing"); setTimeout(go, 260); }
    else go();
  });

  /* --- Mise à jour à chaque changement --- */
  function update(change = {}) {
    const n = cart.count();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = n;
      el.setAttribute("aria-label", `${n} article${n > 1 ? "s" : ""}`);
      if (change.type === "add") { el.classList.remove("is-bump"); void el.offsetWidth; el.classList.add("is-bump"); }
    });
    const highlight = change.type === "add" ? change.id : null;
    document.querySelectorAll("[data-cart-lines]").forEach((c) => {
      // on ne redessine pas pendant une saisie dans un champ quantité (garde le focus)
      if (change.type === "qty" && c.contains(document.activeElement) && document.activeElement.tagName === "INPUT") return;
      FIAMA.renderCartLines(c, { highlight });
    });
    document.querySelectorAll("[data-cart-foot]").forEach((c) => FIAMA.renderCartSummary(c, { withCheckout: !c.hasAttribute("data-no-checkout") }));
    if (change.type === "qty") {
      document.querySelectorAll("[data-cart-lines] [data-stepper]").forEach((st) => {
        const line = cart.lines().find((l) => l.id === st.dataset.lineId);
        const total = st.closest(".cart-line")?.querySelector(".cart-line__total");
        if (line && total && line.lineTotal != null) total.textContent = price(line.lineTotal);
      });
    }
    if (change.type === "remove" && change.removed) {
      const p = FIAMA.getProduct(change.id);
      FIAMA.toast(`${p.fullName} retiré du panier.`, { label: "Annuler", run: () => cart.restore(change.removed, change.index) });
    }
  }

  cart.subscribe(update);
  update();
})();
