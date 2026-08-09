/**
 * Source de données unique du site vitrine du Groupe Dalmitty & Co.
 *
 * IMPORTANT : ce site est indépendant du projet « Dalmitty néobanque ». Ici,
 * « Dalmitty » désigne le Groupe Dalmitty & Co, entreprise de commerce de
 * matériel électronique dirigée par Ismael Barry (PDG), basée à Nampala
 * (Mozambique) et livrant partout en Afrique via des partenaires chinois et
 * américains.
 *
 * Toute modification de contenu se fait ici, sans toucher aux composants.
 */

import type {
  SiteData,
  Profile,
  HeroGradient,
  NavItem,
  Stat,
  Product,
  WhyItem,
  Step,
  Testimonial,
  FaqItem,
  SocialLink,
} from "@/types";

/* -------------------------------------------------------------------------- */
/*  Identité                                                                     */
/* -------------------------------------------------------------------------- */

const profile: Profile = {
  name: "Groupe Dalmitty & Co",
  monogram: "GD",
  role: "Commerce de matériel électronique",
  tagline:
    "Importation et distribution de matériel électronique, en gros et au détail — livré partout en Afrique via nos partenaires chinois et américains.",
  bio: "Le Groupe Dalmitty & Co, dirigé par Ismael Barry, est une entreprise spécialisée dans le commerce de matériel électronique. Depuis notre siège de Nampala, au Mozambique, nous approvisionnons particuliers, revendeurs et entreprises partout en Afrique. Grâce à notre réseau de partenaires vérifiés en Chine et aux États-Unis, nous garantissons un sourcing fiable, des prix justes et une livraison maîtrisée — du premier contact à la réception finale.",
  location: "Siège : Mercado central, Nampala, Mozambique — Livraison partout en Afrique",
  email: "dalmittyismailabarry556@gmail.com",
  phone: "+258 84 382 9969",
  available: true,
};

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                   */
/* -------------------------------------------------------------------------- */

const nav: NavItem[] = [
  { label: "À propos", href: "#apropos" },
  { label: "Produits", href: "#produits" },
  { label: "Atouts", href: "#atouts" },
  { label: "Process", href: "#process" },
  { label: "Témoignages", href: "#temoignages" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/* -------------------------------------------------------------------------- */
/*  Hero : gradient 3D (palette commerce premium : navy / or / émeraude)         */
/* -------------------------------------------------------------------------- */

const heroGradient: HeroGradient = {
  type: "plane",
  color1: "#0b1220", // navy nocturne (plus profond)
  color2: "#d97706", // or vif (amber-600)
  color3: "#059669", // émeraude lumineuse (emerald-600)
  uSpeed: 0.4,
  uStrength: 5,
  uFrequency: 4.5,
  cPolarAngle: 90,
  cDistance: 3.4,
  lightType: "3d",
  grain: true,
};

/* -------------------------------------------------------------------------- */
/*  Chiffres clés                                                                */
/* -------------------------------------------------------------------------- */

const stats: Stat[] = [
  { id: "experience", value: "15+", label: "Ans d'expérience" },
  { id: "clients", value: "6 000+", label: "Clients satisfaits" },
  { id: "references", value: "1 500+", label: "Références électronique" },
  { id: "pays", value: "20+", label: "Pays livrés en Afrique" },
];

/* -------------------------------------------------------------------------- */
/*  Produits / domaines d'activité (électronique)                                */
/* -------------------------------------------------------------------------- */

const products: Product[] = [
  {
    id: "smartphones",
    icon: "Smartphone",
    title: "Smartphones & tablettes",
    description:
      "Smartphones et tablettes des grandes marques, en gros et au détail, pour revendeurs, entreprises et particuliers.",
    tags: ["Gros", "Détail", "Marques"],
  },
  {
    id: "tv-multimedia",
    icon: "Tv",
    title: "TV & multimédia",
    description:
      "Téléviseurs, chaînes hi-fi, son et vidéo pour la maison, la boutique et l'hôtellerie.",
    tags: ["TV", "Son", "Vidéo"],
  },
  {
    id: "informatique",
    icon: "Laptop",
    title: "Ordinateurs & bureautique",
    description:
      "Ordinateurs portables, de bureau, accessoires et matériel bureautique pour professionnels et étudiants.",
    tags: ["PC", "Bureautique", "Pro"],
  },
  {
    id: "electromenager",
    icon: "Refrigerator",
    title: "Électroménager",
    description:
      "Réfrigérateurs, cuisinières, climatiseurs et petit électroménager, source et livrés partout en Afrique.",
    tags: ["Maison", "Cuisine", "Confort"],
  },
  {
    id: "connectique",
    icon: "Cable",
    title: "Accessoires & connectique",
    description:
      "Câbles, chargeurs, coques, écouteurs et accessoires connectés en grandes quantités pour revendeurs.",
    tags: ["Accessoires", "Gros", "Connectique"],
  },
  {
    id: "sourcing",
    icon: "Globe",
    title: "Sourcing sur-mesure (Chine & USA)",
    description:
      "Un produit spécifique ? Nous le sourçons via nos partenaires chinois et américains, du devis à la livraison.",
    tags: ["Sur-mesure", "Chine", "USA"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Atouts différenciants                                                        */
/* -------------------------------------------------------------------------- */

const why: WhyItem[] = [
  {
    id: "prix",
    icon: "BadgePercent",
    title: "Prix justes & transparents",
    description:
      "Des tarifs négociés au plus près de la source, sans frais cachés : vous savez exactement ce que vous payez.",
  },
  {
    id: "delais",
    icon: "Timer",
    title: "Délais tenus",
    description:
      "Un suivi rigoureux de chaque commande, du fournisseur à la livraison, pour respecter les engagements annoncés.",
  },
  {
    id: "partenaires",
    icon: "ShieldCheck",
    title: "Partenaires chinois & américains vérifiés",
    description:
      "Un réseau de fournisseurs sérieux en Chine et aux États-Unis, audités régulièrement, pour limiter les risques.",
  },
  {
    id: "afrique",
    icon: "Truck",
    title: "Livraison partout en Afrique",
    description:
      "Depuis Nampala, nous expédions dans toute l'Afrique via nos partenaires logistiques, avec un suivi complet.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Process de collaboration                                                     */
/* -------------------------------------------------------------------------- */

const steps: Step[] = [
  {
    id: "brief",
    step: "01",
    title: "Brief & besoin",
    description:
      "On échange sur vos besoins en matériel, les quantités, votre budget et vos délais souhaités.",
  },
  {
    id: "sourcing",
    step: "02",
    title: "Sourcing (Chine & USA) & devis",
    description:
      "Nous sélectionnons les meilleurs fournisseurs parmi nos partenaires et vous remettons un devis clair.",
  },
  {
    id: "commande",
    step: "03",
    title: "Commande & contrôle qualité",
    description:
      "Passage de commande, contrôle des produits avant expédition et suivi de l'acheminement en temps réel.",
  },
  {
    id: "livraison",
    step: "04",
    title: "Livraison en Afrique & après-vente",
    description:
      "Réception, livraison finale partout en Afrique et accompagnement pour toute question ou réclamation.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Témoignages (conformes au métier)                                            */
/* -------------------------------------------------------------------------- */

const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "J'ai commandé 50 smartphones pour ma boutique. Livrés en 5 jours depuis Nampala, qualité au rendez-vous. Service vraiment pro.",
    author: "Amina C.",
    role: "Revendeuse — Nampala, Mozambique",
    initials: "AC",
  },
  {
    id: "t2",
    quote:
      "Sourcing de composants via leurs partenaires chinois : prix imbattables et délais respectés. Un partenaire fiable pour mon activité d'import.",
    author: "Yao K.",
    role: "Importateur — Abidjan, Côte d'Ivoire",
    initials: "YK",
  },
  {
    id: "t3",
    quote:
      "TV et postes multimédia pour mon hôtel, expédiés depuis les États-Unis. Le PDG m'a suivi personnellement du début à la fin. Ultra-pro.",
    author: "Chidi O.",
    role: "Gérant hôtelier — Lagos, Nigeria",
    initials: "CO",
  },
];

/* -------------------------------------------------------------------------- */
/*  FAQ                                                                          */
/* -------------------------------------------------------------------------- */

const faq: FaqItem[] = [
  {
    id: "q1",
    question: "Quels sont les délais de livraison ?",
    answer:
      "Produit en stock à Nampala : 24 à 72 h. Produit sourcé via nos partenaires chinois ou américains : 2 à 4 semaines. Un délai précis est indiqué sur chaque devis, selon votre pays de destination en Afrique.",
  },
  {
    id: "q2",
    question: "Livrez-vous en dehors du Mozambique ?",
    answer:
      "Oui. Nous livrons partout en Afrique via nos partenaires logistiques. Les frais de transport sont calculés selon la destination et inclus dans le devis.",
  },
  {
    id: "q3",
    question: "Acceptez-vous les commandes en gros ?",
    answer:
      "Oui. La distribution de gros est au cœur de notre activité, avec des tarifs dégressifs selon les quantités et un approvisionnement régulier en matériel électronique.",
  },
  {
    id: "q4",
    question: "Quels modes de paiement acceptez-vous ?",
    answer:
      "Espèces, virement bancaire, mobile money et Wave. Pour les commandes sur-mesure, un acompte est demandé à la commande.",
  },
  {
    id: "q5",
    question: "Que se passe-t-il si un produit est défectueux ?",
    answer:
      "Un contrôle qualité est effectué avant expédition. En cas de défaut constaté à la réception, un échange ou un remboursement est organisé selon les conditions du devis et la garantie du produit.",
  },
  {
    id: "q6",
    question: "Puis-je contacter directement le PDG ?",
    answer:
      "Oui. Vous pouvez joindre directement Ismael Barry, PDG, sur WhatsApp au +258 87 567 4644 pour toute demande ou commande.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Réseaux / contact                                                            */
/* -------------------------------------------------------------------------- */

const socials: SocialLink[] = [
  {
    label: "WhatsApp (Ismael Barry — PDG)",
    url: "https://wa.me/258843829969",
    type: "whatsapp",
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/share/1Q51MR12ni/",
    type: "facebook",
  },
  { label: "LinkedIn", url: "https://linkedin.com/in/dalmitty", type: "linkedin" },
  { label: "Instagram", url: "https://instagram.com/dalmitty", type: "website" },
  { label: "Site web", url: "https://groupe-dalmitty.com", type: "website" },
];

/* -------------------------------------------------------------------------- */
/*  Export agrégé                                                                */
/* -------------------------------------------------------------------------- */

export const portfolio: SiteData = {
  profile,
  heroGradient,
  nav,
  stats,
  products,
  why,
  steps,
  testimonials,
  faq,
  socials,
};

/** Accès rapides typés (utilisés par les composants partagés). */
export {
  profile,
  heroGradient,
  nav,
  stats,
  products,
  why,
  steps,
  testimonials,
  faq,
  socials,
};