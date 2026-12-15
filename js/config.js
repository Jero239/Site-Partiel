/* ==========================================================================
   FIAMA · Configuration de la marque
   C'est ici qu'on remplace le logo, les réseaux sociaux et les textes communs.
   Les scripts sont « classiques » (pas de modules) pour que le site marche
   aussi en ouvrant index.html directement depuis le disque.
   ========================================================================== */
window.FIAMA = window.FIAMA || {};

FIAMA.config = {
  name: "fiama",
  tagline: "eau pétillante",

  /* LOGO PROVISOIRE : pour le changer, remplacer ces fichiers (SVG ou PNG),
     sans toucher au reste. « clair » = sur fond sombre, « fonce » = sur fond clair.
     Le format horizontal est conseillé (largeur ≈ 4 × hauteur). */
  logo: {
    clair: "assets/brand/logo-clair.svg",
    fonce: "assets/brand/logo-fonce.svg",
    lockupClair: "assets/brand/logo-lockup-clair.svg",
    alt: "fiama, eau pétillante",
  },

  /* Concept et positionnement : textes repris du Google Doc (onglet Concept & Naming) */
  concept: "Faire pétiller les instants qui nous rapprochent.",
  conceptAlt: "L’exceptionnel n’a pas besoin d’alcool pour pétiller.",
  positioning: "L’élégance des bulles au service des plus beaux instants de partage et de célébrations.",

  /* Réseaux cités dans le Google Doc (cibles et campagne digitale).
     Les comptes n'existent pas encore : url à renseigner. */
  socials: [
    { name: "Instagram", url: "", handle: "@fiama.eau" },
    { name: "Facebook", url: "", handle: "fiama eau pétillante" },
    { name: "TikTok", url: "", handle: "@fiama.eau" },
  ],

  /* Affiche les étiquettes « à compléter » sur tout ce qui manque au Google Doc.
     Mettre false pour une présentation sans annotations. */
  showDraftNotes: false,

  /* Livraison (en centimes) : offerte dès 30 €, sinon 4,90 € */
  freeShippingFrom: 3000,
  shippingFee: 490,

  currency: "EUR",
  locale: "fr-FR",
  storageKey: "fiama.panier.v1",
};
