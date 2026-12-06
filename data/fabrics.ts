export type FabricCategory = "soies" | "organzas" | "vestes" | "soiree";

export interface FabricItem {
  id: string;
  name: string;
  category: FabricCategory;
  categoryLabel: string;
  unitType: "mètre" | "pièce" | "forfait";
  price: number;
  stockLabel: string;
  touch: string;
  drape: string;
  description: string;
  modelName: string;
  fabricImage: string;
  modelImage: string;
}

export const WHATSAPP_NUMBER = "242068932993"; // Remplace par ton numéro WhatsApp (sans le +)
export const MARY_DESIGN_URL = "#mary-design"; // Remplace par le lien du site Mary Design

// Toutes les images viennent de Pexels (licence gratuite, usage commercial autorisé, sans attribution obligatoire).
// Page source de chaque photo indiquée en commentaire pour vérifier ou remplacer.
const pexels = (id: number, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// Images Unsplash (licence gratuite, usage commercial autorisé, sans attribution obligatoire).
const unsplash = (photoId: string, w = 900) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&q=80`;

// Gros plan sur le tissu, découpé dans la MÊME photo que le modèle :
// le tissu affiché est exactement celui que porte le mannequin.
const unsplashZoom = (photoId: string, x: number, y: number, zoom: number) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}&w=900&h=1080&q=80`;

export const HERO_SLIDES = [
  {
    id: "slide-1",
    eyebrow: "MAISON DE TISSUS · POINTE-NOIRE",
    title: "L'élégance commence par la trame.",
    subtitle:
      "Soies de Paris, organzas, crêpes et étoffes de veste sélectionnés avec exigence. Découvrez la matière brute et son tombé porté.",
    // Rouleaux de tissus dans un atelier de couture
    // pexels.com/photo/rolls-of-assorted-fabrics-and-textiles-and-sewing-patterns-inside-tailor-atelier-3965543/
    image: pexels(3965543, 1600),
    ctaLabel: "Explorer les 11 tissus",
    ctaHref: "#catalogue",
  },
  {
    id: "slide-2",
    eyebrow: "DE LA MATIÈRE À LA COUPE",
    title: "Visualisez chaque étoffe portée.",
    subtitle:
      "Commandez votre tissu au mètre, à la pièce ou au forfait, ou confiez sa réalisation à notre maison partenaire Mary Design.",
    // Femme africaine en robe blanche traditionnelle
    // pexels.com/photo/elegant-african-woman-in-flowing-white-dress-40114264/
    image: pexels(40114264, 1600),
    ctaLabel: "Découvrir Mary Design",
    ctaHref: "#mary-design",
  },
];

export const FABRICS: FabricItem[] = [
  {
    id: "soie-non-stretch",
    name: "Tissu Soie Non Stretch",
    category: "soies",
    categoryLabel: "Soies & Crêpes",
    unitType: "pièce",
    price: 8000, // Acheté 4 000 FCFA
    stockLabel: "10 pièces disponibles",
    touch: "Lisse & soyeux",
    drape: "Fluide & net",
    description:
      "Une étoffe soyeuse sans élasticité au tombé élégant, idéale pour des robes droites, chemisiers raffinés et ensembles habillés.",
    modelName: "Ensemble Soie",
    // Photo locale : moitié gauche de soi.jpeg (rouleau et tissus)
    fabricImage: "/images/soie-non-stretch-tissu.jpg",
    // Photo locale : moitié droite de soi.jpeg (robe sur mannequin de couture)
    modelImage: "/images/soie-non-stretch-modele.jpg",
  },
  {
    id: "soie-stretch",
    name: "Tissu Soie Stretch",
    category: "soies",
    categoryLabel: "Soies & Crêpes",
    unitType: "pièce",
    price: 8000, // Acheté 4 000 FCFA
    stockLabel: "6 pièces disponibles",
    touch: "Doux & souple",
    drape: "Épouse la silhouette",
    description:
      "Toute la brillance délicate de la soie alliée à une légère extensibilité pour un confort parfait sur les coupes ajustées.",
    modelName: "Robe Ajustée",
    // Visuel du tissu (atelier)
    fabricImage: "/images/soie-stretch-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/soie-stretch-modele.jpg",
  },
  {
    id: "tissus-veste-motifs",
    name: "Tissus Veste à Motifs (4 couleurs)",
    category: "vestes",
    categoryLabel: "Tissus Vestes",
    unitType: "mètre",
    price: 12000, // Acheté 6 000 FCFA
    stockLabel: "12 m disponibles",
    touch: "Texturé & tissé",
    drape: "Structuré",
    description:
      "Étoffe de tailleur au tissage riche déclinée en quatre harmonies de couleurs. Parfaite pour les vestes coupées et ensembles de caractère.",
    modelName: "Veste Tailleur",
    // Visuel du tissu (atelier)
    fabricImage: "/images/veste-motifs-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/veste-motifs-modele.jpg",
  },
  {
    id: "tissu-beige-veste",
    name: "Tissu Beige Veste",
    category: "vestes",
    categoryLabel: "Tissus Vestes",
    unitType: "mètre",
    price: 12000, // Acheté 6 000 FCFA
    stockLabel: "4 m disponibles",
    touch: "Net & dense",
    drape: "Tenue architecturale",
    description:
      "Un beige intemporel à la tenue impeccable, pensé pour un blazer lumineux, un pantalon tailleur ou une jupe structurée.",
    modelName: "Tailleur Sable",
    // Visuel du tissu (atelier)
    fabricImage: "/images/beige-veste-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/beige-veste-modele.jpg",
  },
  {
    id: "organza-marron",
    name: "Organza Marron",
    category: "organzas",
    categoryLabel: "Organzas",
    unitType: "mètre",
    price: 5000, // Acheté 2 500 FCFA
    stockLabel: "12 m disponibles",
    touch: "Aérien & vaporeux",
    drape: "Volume léger",
    description:
      "Voile d'organza brun profond aux reflets subtils, idéal pour créer des manches bouffantes, superpositions et finitions couture.",
    modelName: "Robe Voile Brun",
    // Visuel du tissu (atelier)
    fabricImage: "/images/organza-marron-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/organza-marron-modele.jpg",
  },
  {
    id: "soie-paris-marron-fonce",
    name: "Soie de Paris Marron Foncé",
    category: "soies",
    categoryLabel: "Soies & Crêpes",
    unitType: "mètre",
    price: 8000, // Acheté 4 000 FCFA
    stockLabel: "10 m disponibles",
    touch: "Satiné & précieux",
    drape: "Fluide",
    description:
      "Une teinte chocolat profond d'une grande élégance, au toucher soyeux et au tombé fluide pour robes longues et ensembles.",
    modelName: "Robe Shilo",
    // Visuel du tissu (atelier)
    fabricImage: "/images/soie-marron-fonce-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/soie-marron-fonce-modele.jpg",
  },
  {
    id: "organza-beige",
    name: "Organza Beige",
    category: "organzas",
    categoryLabel: "Organzas",
    unitType: "mètre",
    price: 5000, // Acheté 2 500 FCFA
    stockLabel: "3 m disponibles",
    touch: "Fin & lumineux",
    drape: "Transparence douce",
    description:
      "Un voile beige clair délicat qui capte la lumière, parfait pour sublimer une tenue de réception ou des détails couture.",
    modelName: "Robe Lumière",
    // Visuel du tissu (atelier)
    fabricImage: "/images/organza-beige-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/organza-beige-modele.jpg",
  },
  {
    id: "crepe-paris-beige",
    name: "Crêpe Paris Beige",
    category: "soies",
    categoryLabel: "Soies & Crêpes",
    unitType: "mètre",
    price: 8000, // Acheté 4 000 FCFA
    stockLabel: "4 m disponibles",
    touch: "Mat & fluide",
    drape: "Tombé impeccable",
    description:
      "Le crêpe de référence pour des lignes pures et sobres. Ne froisse presque pas et offre un rendu chic du matin au soir.",
    modelName: "Tunique Ivoire",
    // Visuel du tissu (atelier)
    fabricImage: "/images/crepe-beige-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/crepe-beige-modele.jpg",
  },
  {
    id: "tissu-coco-nduda",
    name: "Tissu Kôkô Dunda (Coupe complète)",
    category: "soiree",
    categoryLabel: "Soirée",
    unitType: "forfait",
    price: 24000, // Acheté 12 000 FCFA
    stockLabel: "Pièce unique (forfait)",
    touch: "Texturé & noble",
    drape: "Majestueux",
    description:
      "Tissu teint à la main selon le savoir-faire de Bobo-Dioulasso (Burkina Faso) : chaque pièce est unique. Proposé au forfait complet pour une tenue d'exception.",
    modelName: "Tenue Prestige",
    // Visuel du tissu (atelier)
    fabricImage: "/images/koko-dunda-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/koko-dunda-modele.jpg",
  },
  {
    id: "tissu-soiree-stretch-beige",
    name: "Tissu Soirée Stretch Beige",
    category: "soiree",
    categoryLabel: "Soirée",
    unitType: "mètre",
    price: 9000, // Acheté 4 500 FCFA
    stockLabel: "4 m disponibles",
    touch: "Soyeux & extensible",
    drape: "Galbant",
    description:
      "Une étoffe de soirée lumineuse et souple pensée pour les robes de cérémonie, dîners et silhouettes drapées.",
    modelName: "Robe de Soirée Beige",
    // Visuel du tissu (atelier)
    fabricImage: "/images/soiree-stretch-beige-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/soiree-stretch-beige-modele.jpg",
  },
  {
    id: "demi-metre-soiree-stretch",
    name: "Coupon Soirée Stretch Beige (0,5 m)",
    category: "soiree",
    categoryLabel: "Soirée",
    unitType: "forfait",
    price: 5000, // Acheté 2 500 FCFA
    stockLabel: "1 coupon disponible",
    touch: "Soyeux & extensible",
    drape: "Idéal haut / empiècement",
    description:
      "Un demi-mètre assorti parfait pour un bustier, des manches contrastées, un foulard ou des finitions sur-mesure.",
    modelName: "Bustier Soirée",
    // Visuel du tissu (atelier)
    fabricImage: "/images/coupon-soiree-tissu.jpg",
    // Création sur mannequin de couture
    modelImage: "/images/coupon-soiree-modele.jpg",
  },
];
