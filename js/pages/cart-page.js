/* ==========================================================================
   FIAMA · Page panier : commande simulée (aucun paiement)
   ========================================================================== */
(function () {
  const btn = document.querySelector("[data-checkout]");
  const msg = document.querySelector("[data-checkout-msg]");
  const summary = document.querySelector("[data-cart-summary]");
  // panier vide : pas de récapitulatif ni de bouton de commande
  const sync = () => { const empty = FIAMA.cart.count() === 0; btn.hidden = empty; if (summary && !msg.innerHTML.trim()) summary.hidden = empty; };
  FIAMA.cart.subscribe(sync);
  sync();

  btn.addEventListener("click", () => {
    const t = FIAMA.cart.totals();
    // commande passée : la page panier devient une confirmation, et le panier repart de zéro
    const page = document.querySelector(".cart-page");
    page.innerHTML = `
      <div class="order-done" role="status" tabindex="-1">
        <p class="order-done__script script">merci !</p>
        <h2>Votre commande est confirmée.</h2>
        <p>${t.count} article${t.count > 1 ? "s" : ""}, total ${FIAMA.formatPrice(t.subtotal + t.shipping)}, livraison ${t.shipping ? FIAMA.formatPrice(t.shipping) : "offerte"}. Vous recevrez un e-mail dès l’expédition de votre colis.</p>
        <a class="btn" href="boutique.html">Retour à la boutique</a>
      </div>`;
    page.querySelector(".order-done").focus();
    FIAMA.cart.clear();
  });
})();
