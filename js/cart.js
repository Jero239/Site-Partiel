/* ==========================================================================
   FIAMA · Panier (logique pure, sans affichage)
   Sauvegarde dans localStorage, synchronisée entre les onglets.
   API : FIAMA.cart.add(id, qty) · setQty(id, qty) · remove(id) · clear()
         lines() · count() · totals() · subscribe(fn)
   ========================================================================== */
window.FIAMA = window.FIAMA || {};

(function () {
  const KEY = (FIAMA.config && FIAMA.config.storageKey) || "fiama.panier.v1";
  const MAX_QTY = 99;
  const listeners = new Set();

  // Stockage en mémoire si localStorage est indisponible (navigation privée stricte)
  let memory = "[]";
  const store = {
    get() { try { return localStorage.getItem(KEY); } catch { return memory; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch { memory = v; } },
  };

  const clampQty = (n) => Math.min(MAX_QTY, Math.max(0, Math.floor(Number(n) || 0)));

  /* Le contenu de localStorage n'est pas fiable (modifiable, ancien format) :
     on ne garde que des produits connus avec une quantité valide. */
  function read() {
    let raw;
    try { raw = JSON.parse(store.get() || "[]"); } catch { raw = []; }
    if (!Array.isArray(raw)) return [];
    const seen = new Map();
    for (const item of raw) {
      if (!item || typeof item.id !== "string" || !FIAMA.getProduct(item.id)) continue;
      const qty = clampQty(item.qty);
      if (qty > 0) seen.set(item.id, Math.min(MAX_QTY, (seen.get(item.id) || 0) + qty));
    }
    return [...seen].map(([id, qty]) => ({ id, qty }));
  }

  let items = read();

  function commit(change) {
    store.set(JSON.stringify(items));
    listeners.forEach((fn) => fn(change));
  }

  const cart = {
    add(id, qty = 1) {
      if (!FIAMA.getProduct(id)) return;
      const line = items.find((l) => l.id === id);
      const n = clampQty(qty);
      if (!n) return;
      if (line) line.qty = Math.min(MAX_QTY, line.qty + n);
      else items.push({ id, qty: n });
      commit({ type: "add", id });
    },
    setQty(id, qty) {
      const n = clampQty(qty);
      if (n === 0) return cart.remove(id);
      const line = items.find((l) => l.id === id);
      if (!line || line.qty === n) return;
      line.qty = n;
      commit({ type: "qty", id });
    },
    remove(id) {
      const index = items.findIndex((l) => l.id === id);
      if (index === -1) return;
      const [removed] = items.splice(index, 1);
      commit({ type: "remove", id, removed, index });
    },
    restore(line, index) { // annulation d'une suppression
      if (!line || items.some((l) => l.id === line.id)) return;
      items.splice(Math.min(index, items.length), 0, { id: line.id, qty: clampQty(line.qty) || 1 });
      commit({ type: "add", id: line.id });
    },
    clear() { items = []; commit({ type: "clear" }); },

    lines() {
      return items.map((l) => {
        const product = FIAMA.getProduct(l.id);
        const lineTotal = product.price == null ? null : product.price * l.qty;
        return { ...l, product, lineTotal };
      });
    },
    count() { return items.reduce((s, l) => s + l.qty, 0); },
    /* subtotal = somme des lignes qui ont un prix ; unpriced = lignes « prix à définir » */
    totals() {
      const lines = cart.lines();
      const subtotal = lines.reduce((s, l) => s + (l.lineTotal || 0), 0);
      const unpriced = lines.filter((l) => l.lineTotal == null).length;
      const hasDraftPrice = lines.some((l) => l.product.priceDraft);
      const C = FIAMA.config || {};
      // livraison offerte à partir du seuil, sinon forfait
      const shipping = !subtotal || subtotal >= (C.freeShippingFrom || 0) ? 0 : (C.shippingFee || 0);
      return { subtotal, unpriced, hasDraftPrice, shipping, count: cart.count() };
    },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };

  // Un autre onglet a modifié le panier
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    items = read();
    listeners.forEach((fn) => fn({ type: "sync" }));
  });

  const fmt = new Intl.NumberFormat((FIAMA.config && FIAMA.config.locale) || "fr-FR", {
    style: "currency",
    currency: (FIAMA.config && FIAMA.config.currency) || "EUR",
  });
  FIAMA.formatPrice = (cents) => (cents == null ? null : fmt.format(cents / 100));

  FIAMA.cart = cart;
})();
