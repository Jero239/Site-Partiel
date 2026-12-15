/* ==========================================================================
   FIAMA · Structure commune (en-tête, menu mobile, panier latéral, pied de page)
   Une seule source pour toutes les pages : chaque page contient seulement
   <div data-site-header></div> et <div data-site-footer></div>.
   ========================================================================== */
window.FIAMA = window.FIAMA || {};

(function () {
  const C = FIAMA.config;
  const page = document.body.dataset.page || "";

  const icon = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  };

  const nav = [
    { href: "boutique.html", label: "Boutique", page: "boutique" },
    { href: "offres.html", label: "Nos offres", page: "offres" },
    { href: "index.html#deux-vies", label: "La bouteille", page: "" },
    { href: "index.html#marque", label: "La marque", page: "" },
    { href: "index.html#film", label: "Le film", page: "" },
  ];

  const logo = (cls = "brand") => `
    <a class="${cls}" href="index.html" aria-label="${C.name}, retour à l’accueil">
      <img class="logo-clair" src="${C.logo.clair}" alt="" width="400" height="100">
      <img class="logo-fonce" src="${C.logo.fonce}" alt="" width="400" height="100">
    </a>`;

  const navLinks = nav
    .map((l) => `<a href="${l.href}"${l.page && l.page === page ? ' aria-current="page"' : ""}>${l.label}</a>`)
    .join("");

  /* --- En-tête --- */
  const headerSlot = document.querySelector("[data-site-header]");
  if (headerSlot) {
    headerSlot.outerHTML = `
      <a class="skip-link" href="#contenu">Aller au contenu</a>
      <header class="site-header">
        <div class="wrap site-header__inner">
          <div>
            <nav class="site-nav" aria-label="Navigation principale">${navLinks}</nav>
            <button class="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="menu-mobile">
              <span aria-hidden="true"></span>Menu
            </button>
          </div>
          ${logo()}
          <div class="header-actions">
            <button class="header-cart" type="button" data-open-cart aria-haspopup="dialog" aria-controls="panier">
              ${icon.bag}<span class="header-cart__label">Panier</span>
              <span class="count" data-cart-count aria-label="0 article">0</span>
            </button>
          </div>
        </div>
      </header>

      <dialog class="panel panel--menu on-brand" id="menu-mobile" aria-label="Menu">
        <div class="panel__inner">
          <div class="panel__head">
            ${logo()}
            <button class="panel__close" type="button" data-close aria-label="Fermer le menu">${icon.close}</button>
          </div>
          <nav class="menu-links" aria-label="Menu mobile">
            <a href="index.html" style="--i:0">Accueil</a>
            ${nav.map((l, i) => `<a href="${l.href}" style="--i:${i + 1}">${l.label}</a>`).join("")}
          </nav>
          <div class="menu-foot">
            <button class="btn btn--light btn--block" type="button" data-open-cart>Voir le panier</button>
          </div>
        </div>
      </dialog>

      <dialog class="panel" id="panier" aria-labelledby="panier-titre">
        <div class="panel__inner">
          <div class="panel__head">
            <h2 id="panier-titre">Votre panier</h2>
            <button class="panel__close" type="button" data-close aria-label="Fermer le panier">${icon.close}</button>
          </div>
          <div class="cart-lines" data-cart-lines></div>
          <div class="cart-foot" data-cart-foot></div>
        </div>
      </dialog>

      <div class="toast-region" role="status" aria-live="polite" data-toasts></div>`;
  }

  /* --- Pied de page --- */
  const footerSlot = document.querySelector("[data-site-footer]");
  if (footerSlot) {
    const socials = C.socials
      .map((s) => s.url
        ? `<li><a href="${s.url}" rel="noopener" target="_blank">${s.name}</a></li>`
        : `<li class="footer-social"><span>${s.name}</span> <small>${s.handle || ""}</small></li>`)
      .join("");
    footerSlot.outerHTML = `
      <footer class="site-footer on-deep">
        <div class="wrap">
          <p class="footer-word" aria-hidden="true">${C.concept}</p>
          <div class="footer-top">
            <div class="footer-brand">
              ${logo()}
              <p>${C.positioning}</p>
            </div>
            <div class="footer-col">
              <h2>Boutique</h2>
              <ul role="list">
                <li><a href="produit.html?id=verre-bordeaux">Verre bordeaux</a></li>
                <li><a href="produit.html?id=verre-clair">Verre clair</a></li>
                <li><a href="offres.html">Le pack et son coffret</a></li>
                <li><a href="panier.html">Panier</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h2>La marque</h2>
              <ul role="list">
                <li><a href="index.html#marque">Notre eau</a></li>
                <li><a href="index.html#deux-vies">Une bouteille, deux vies</a></li>
                <li><a href="index.html#moments">Toutes les fêtes</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h2>Suivre fiama</h2>
              <ul role="list">${socials}</ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 ${C.name}</span>
            <a href="mentions-legales.html">Mentions légales</a>
            <span>Projet étudiant B1 CWM : site de démonstration, aucune vente réelle.</span>
          </div>
        </div>
      </footer>`;
  }

  if (!C.showDraftNotes) document.documentElement.classList.add("hide-drafts");

  document.querySelectorAll("[data-no-link]").forEach((a) =>
    a.addEventListener("click", (e) => e.preventDefault()));

  /* --- Panneaux : ouverture / fermeture --- */
  FIAMA.openPanel = (id) => {
    document.querySelectorAll("dialog[open]").forEach((d) => d.id !== id && d.close());
    const d = document.getElementById(id);
    if (d && !d.open) d.showModal();
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-cart]")) { e.preventDefault(); FIAMA.openPanel("panier"); }
    if (e.target.closest(".menu-toggle")) FIAMA.openPanel("menu-mobile");
    const close = e.target.closest("[data-close]");
    if (close) close.closest("dialog").close();
    // clic sur le fond assombri (en dehors du panneau)
    if (e.target.tagName === "DIALOG") e.target.close();
    // un lien du menu vers une ancre de la même page referme le menu
    if (e.target.closest(".menu-links a")) document.getElementById("menu-mobile").close();
  });

  /* --- En-tête : fond plein après le haut de page, masqué en descendant --- */
  const header = document.querySelector(".site-header");
  if (header) {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-solid", y > 40);
      header.classList.toggle("is-hidden", y > 320 && y > lastY && !document.querySelector("dialog[open]"));
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* --- Messages éphémères --- */
  FIAMA.toast = (text, action) => {
    const region = document.querySelector("[data-toasts]");
    if (!region) return;
    // un panneau ouvert rend le reste de la page inactif : le message s'affiche dedans
    const host = document.querySelector("dialog[open]") || document.body;
    if (region.parentElement !== host) host.append(region);
    region.querySelectorAll(".toast").forEach((t) => t.remove()); // un seul message à la fois
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span></span>`;
    el.firstChild.textContent = text;
    if (action) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = action.label;
      b.addEventListener("click", () => { action.run(); dismiss(); });
      el.append(b);
    }
    region.append(el);
    const dismiss = () => { el.classList.add("is-leaving"); setTimeout(() => el.remove(), 200); };
    setTimeout(dismiss, action ? 6000 : 3200);
  };

  /* Typographie française : espace insécable avant « : ; ! ? » et dans les guillemets,
     pour qu'aucun signe ne se retrouve seul en début de ligne. Couvre aussi le contenu
     ajouté plus tard (panier, fiches produits). */
  const fixSpaces = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode?.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    for (let n; (n = walker.nextNode()); ) {
      const v = n.nodeValue.replace(/ ([:;!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
      if (v !== n.nodeValue) n.nodeValue = v;
    }
  };
  fixSpaces(document.body);
  new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach((n) => {
    if (n.nodeType === 1) fixSpaces(n);
    else if (n.nodeType === 3 && n.parentNode) fixSpaces(n.parentNode);
  }))).observe(document.body, { childList: true, subtree: true });
})();
