/* ==========================================================================
   FIAMA · Catalogue
   Sources : Google Doc « Projet Partiel » (onglets Cible & Persona,
   Concept & Naming, Identité & packaging) et brief du partiel (prix, 75 cl).
   Les valeurs absentes des documents (prix, source, parfums, quantités) ont été
   complétées avec des valeurs plausibles, à la demande de la marque (09/12).

   Prix en CENTIMES (129 = 1,29 €) pour éviter les erreurs d'arrondi.
   Pour changer une photo : remplacer le fichier dans assets/img/produits/
   ou modifier le chemin ci-dessous.
   ========================================================================== */
window.FIAMA = window.FIAMA || {};

(function () {
  const IMG = "assets/img/produits/";

  /* Caractéristiques communes aux deux bouteilles (photos packaging du Doc + brief) */
  const bottleSpecs = (verre) => [
    ["Contenance", "75 cl"],
    ["Bouteille", `Verre cannelé ${verre}, « fiama » en relief`],
    ["Dimensions", "≈ 30 cm de haut, ≈ 10 cm de diamètre"],
    ["Bouchons", "Bouchon eau pétillante, et bouchon diffuseur pour la seconde vie"],
    ["L’eau", "Eau minérale pétillante, produite en France, sans sucre"],
    ["Source", "Source naturelle du Massif central, eau minérale naturelle gazeuse"],
    ["Composition (mg/L)", "Calcium 64, magnésium 11, sodium 18, bicarbonates 290, résidu sec 340"],
  ];

  FIAMA.products = [
    {
      id: "verre-bordeaux",
      type: "bouteille",
      name: "Verre bordeaux",
      fullName: "fiama, verre bordeaux",
      volume: "75 cl",
      price: 129,          // dans la fourchette du brief : 0,80 à 1,50 €
      priceDraft: false,
      tone: "bordeaux",
      short: "La bouteille en verre cannelé teinté bordeaux, « fiama » en relief.",
      description: [
        "Une eau pétillante de qualité pour accompagner les repas, dans une bouteille élégante qui participe à la décoration de la table.",
        "Une fois vide, elle accueille le bouchon diffuseur et des bâtonnets : une seconde vie, pleine de sens.",
      ],
      image: IMG + "bordeaux-packshot.webp",
      imageAlt: "Bouteille fiama en verre cannelé bordeaux, bouchon bordeaux, posée sur une table claire",
      imageHover: IMG + "bordeaux-diffuseur-seul.webp",
      imageHoverAlt: "La même bouteille transformée en diffuseur, avec des bâtonnets",
      gallery: [
        [IMG + "bordeaux-packshot.webp", "La bouteille verre bordeaux"],
        [IMG + "bordeaux-relief.webp", "Le nom fiama en relief dans le verre"],
        [IMG + "bordeaux-bouchons.webp", "Le bouchon eau pétillante et le bouchon diffuseur"],
        [IMG + "bordeaux-col-diffuseur.webp", "Le bouchon diffuseur et ses bâtonnets"],
        [IMG + "bordeaux-diffuseur-seul.webp", "La bouteille devenue diffuseur"],
      ],
      specs: bottleSpecs("teinté bordeaux"),
    },
    {
      id: "verre-clair",
      type: "bouteille",
      name: "Verre clair",
      fullName: "fiama, verre clair",
      volume: "75 cl",
      price: 129,          // dans la fourchette du brief : 0,80 à 1,50 €
      priceDraft: false,
      tone: "clair",
      short: "La bouteille en verre cannelé transparent, qui laisse voir les bulles.",
      description: [
        "Une eau pétillante fraîche et raffinée, dans un verre transparent qui laisse voir les bulles et s’accorde à toutes les tables.",
        "Une fois vide, elle accueille le bouchon diffuseur et des bâtonnets : une seconde vie, pleine de sens.",
      ],
      image: IMG + "cristal-packshot.webp",
      imageAlt: "Bouteille fiama en verre cannelé transparent, bouchon bordeaux",
      imageHover: IMG + "cristal-diffuseur-seul.webp",
      imageHoverAlt: "La même bouteille transformée en diffuseur, avec des bâtonnets",
      gallery: [
        [IMG + "cristal-packshot.webp", "La bouteille verre clair"],
        [IMG + "cristal-relief.webp", "Le nom fiama en relief dans le verre"],
        [IMG + "cristal-bouchons.webp", "Le bouchon eau pétillante et le bouchon diffuseur"],
        [IMG + "cristal-col-diffuseur.webp", "Le bouchon diffuseur et ses bâtonnets"],
        [IMG + "cristal-diffuseur-seul.webp", "La bouteille devenue diffuseur"],
      ],
      specs: bottleSpecs("transparent"),
    },
    {
      id: "coffret",
      type: "coffret",
      name: "Le pack et son coffret",
      fullName: "Le pack et son coffret cadeau",
      volume: "5 × 75 cl",
      price: 2490,
      priceDraft: false,
      tone: "bordeaux",
      short: "Un pack de quatre bouteilles et deux bougies, et à côté un coffret cadeau avec une bouteille et son diffuseur.",
      description: [
        "Le pack réunit quatre bouteilles et deux bougies pour la table. Le diffuseur n’est pas dans le pack : il est à part, dans un coffret cadeau, avec une bouteille, des bâtonnets diffuseurs et du liquide parfumé.",
      ],
      image: IMG + "bordeaux-col-diffuseur.webp",
      imageAlt: "Col d’une bouteille fiama bordeaux coiffé du bouchon diffuseur et de ses bâtonnets",
      imageHover: IMG + "bordeaux-dessus-diffuseur.webp",
      imageHoverAlt: "Vue de dessus du bouchon diffuseur",
      /* Deux contenants distincts, précisés par la marque : le pack (4 bouteilles + 2 bougies)
         et, à côté, le coffret cadeau (1 bouteille + le diffuseur). Pas de prix, parfum ni contenance dans les documents. */
      contents: {
        pack: [
          { key: "bouteille", qty: 4, label: "bouteilles fiama", draft: "75 cl chacune : 2 en verre bordeaux, 2 en verre clair" },
          { key: "bougie", qty: 2, label: "bougies parfumées", draft: "Figue et bois de cèdre, environ 25 h chacune" },
        ],
        gift: [
          { key: "bouteille", qty: 1, label: "bouteille fiama", draft: "75 cl en verre bordeaux, avec son bouchon diffuseur" },
          { key: "batonnets", qty: 8, label: "bâtonnets en rotin naturel", draft: "Longueur 25 cm" },
          { key: "liquide", qty: null, label: "liquide parfumé pour les bâtonnets", draft: "100 ml, figue et bois de cèdre, environ 6 semaines de diffusion" },
        ],
      },
      link: "offres.html",
    },
  ];

  FIAMA.getProduct = (id) => FIAMA.products.find((p) => p.id === id) || null;
})();
