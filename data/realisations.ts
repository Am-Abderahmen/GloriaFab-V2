export type RealisationCategory =
  | "vetements"
  | "lingerie"
  | "travail"
  | "sport"
  | "uniformes";

export type RealisationAudience = "homme" | "femme" | "enfant" | "unisexe";

export interface Realisation {
  id: string;
  name: string;
  category: RealisationCategory;
  audience: RealisationAudience;
  description: string;
  material?: string;
  usage?: string;
  customizable?: boolean;
  images: string[]; // max 4
  featured?: boolean;
}

// PLACEHOLDER DATA — Replace images with real GloriaFab photos
// Images use Unsplash placeholders. Replace with optimized WebP/AVIF assets in /public/images/realisations/
export const realisations: Realisation[] = [
  {
    id: "chemise-homme-classique",
    name: "Chemise Homme Classique",
    category: "vetements",
    audience: "homme",
    description:
      "Chemise habillée en coton premium, coupe droite, disponible en plusieurs coloris. Fabrication soignée avec surpiqûres précises.",
    material: "100% Coton peigné",
    usage: "Business / Casual",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "robe-femme-elegante",
    name: "Robe Femme Élégante",
    category: "vetements",
    audience: "femme",
    description:
      "Robe mi-longue en tissu fluide, silhouette élancée. Finitions premium avec détails brodés au col.",
    material: "Viscose douce",
    usage: "Soirée / Fashion",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "ensemble-sport-femme",
    name: "Ensemble Sport Femme",
    category: "sport",
    audience: "femme",
    description:
      "Legging et brassière assortis en tissu technique respirant. Coutures plates pour le confort en mouvement.",
    material: "Polyamide / Élasthane",
    usage: "Sport & fitness",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4f59?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "veste-travail-homme",
    name: "Veste de Travail Homme",
    category: "travail",
    audience: "homme",
    description:
      "Veste professionnelle robuste avec poches fonctionnelles. Tissu résistant aux frottements, confort optimal.",
    material: "Coton/Polyester renforcé",
    usage: "Industrie / Chantier",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "uniforme-hotelier",
    name: "Uniforme Hôtelier",
    category: "uniformes",
    audience: "unisexe",
    description:
      "Collection uniforme pour l'hôtellerie : veste, pantalon, chemise assortie. Élégance et fonctionnalité pour le secteur hospitalier.",
    material: "Mélange polyester premium",
    usage: "Hôtellerie / Restauration",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1583394293214-0b8e1c0a0d5a?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "lingerie-femme-douce",
    name: "Ensemble Lingerie Femme",
    category: "lingerie",
    audience: "femme",
    description:
      "Ensemble soutien-gorge et culotte en dentelle fine. Finitions soignées, broderies délicates, grand confort.",
    material: "Dentelle / Microfibre",
    usage: "Mode / Confort",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "t-shirt-homme-premium",
    name: "T-Shirt Homme Premium",
    category: "vetements",
    audience: "homme",
    description:
      "T-shirt coupe ajustée en coton combed ultra-doux. Idéal pour les collections basics et fashion.",
    material: "100% Coton combed",
    usage: "Casual / Fashion",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "tenue-sport-enfant",
    name: "Tenue Sport Enfant",
    category: "sport",
    audience: "enfant",
    description:
      "Ensemble sportif pour enfants : légèreté, respirabilité et durabilité. Coloris vifs, coutures plates.",
    material: "Polyester technique",
    usage: "Sport scolaire / Loisirs",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "blazer-femme-moderne",
    name: "Blazer Femme Moderne",
    category: "vetements",
    audience: "femme",
    description:
      "Blazer structuré à boutonnage croisé, doublure premium. Coupe contemporaine, idéal pour les collections professionnelles.",
    material: "Laine/Polyester premium",
    usage: "Business / Fashion",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "uniforme-medical",
    name: "Uniforme Médical",
    category: "uniformes",
    audience: "unisexe",
    description:
      "Tunique médicale unisexe légère et respirante. Nombreuses poches fonctionnelles, tissu anti-bactérien.",
    material: "Polycoton traité",
    usage: "Santé / Médical",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "pantalon-travail-femme",
    name: "Pantalon de Travail Femme",
    category: "travail",
    audience: "femme",
    description:
      "Pantalon professionnel femme, coupe droite confortable avec taille élastiquée partiellement. Résistant et élégant.",
    material: "Coton/Polyester",
    usage: "Commerce / Bureau",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4f59?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "jogging-homme-premium",
    name: "Jogging Homme Premium",
    category: "sport",
    audience: "homme",
    description:
      "Ensemble jogging deux pièces haut de gamme. Tissu lourd et doux, bandes latérales contrastées, poignets nervurés.",
    material: "French Terry coton",
    usage: "Sport casual / Loungewear",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&q=80",
    ],
    featured: false,
  },
];
