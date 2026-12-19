/**
 * Contenu traduit du site vitrine de Dalmitty Market Solution (FR / EN / PT).
 *
 * Toute la donnée « métier » (identité, produits, atouts, témoignages, FAQ…)
 * et toutes les chaînes UI vivent ici, par langue. Les composants consomment
 * la langue courante via `useLocale()` (voir `lib/i18n.tsx`).
 *
 * Ce qui NE change pas selon la langue : la palette `heroGradient`
 * (réutilisée depuis `data/portfolio.ts`), les coordonnées `phone`/`email`,
 * le nom commercial `name` et les URLs des réseaux sociaux.
 */

import { heroGradient } from "@/data/portfolio";
import type { SiteData, SocialLink } from "@/types";

/* -------------------------------------------------------------------------- */
/*  Langues disponibles                                                        */
/* -------------------------------------------------------------------------- */

export type Locale = "fr" | "en" | "pt";

export interface LocaleMeta {
  code: Locale;
  label: string;
  flag: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "pt", label: "Português", flag: "🇵🇹" },
];

/* -------------------------------------------------------------------------- */
/*  Chaînes UI (hors données métier)                                           */
/* -------------------------------------------------------------------------- */

export interface UIStrings {
  trust: { label: string }[]; // pastilles de confiance (libellé seul)
  hero: {
    available: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facebook: string;
    scrollAria: string;
  };
  about: { eyebrow: string; title: string; ceoLine: string };
  products: { eyebrow: string; title: string; subtitle: string };
  why: { eyebrow: string; title: string };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    track: {
      title: string;
      ref: string;
      eta: string;
      updated: string;
      stages: [string, string, string, string];
    };
  };
  testimonials: { eyebrow: string; title: string; ratingAria: string };
  faq: { eyebrow: string; title: string };
  cta: { title: string; text: string; button: string; whatsapp: string };
  contact: { title: string; subtitle: string; whatsapp: string };
  form: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    honeypotAria: string;
    submit: string;
    sending: string;
    errors: { name: string; email: string; message: string };
    fallbackError: string;
    fallbackSuccess: string;
  };
  header: { cta: string; openMenu: string; closeMenu: string };
  footer: { socialsAria: string; rights: string };
  whatsapp: { aria: string; sr: string };
  language: { aria: string; label: string };
}

/* -------------------------------------------------------------------------- */
/*  Données métier, par langue                                                 */
/* -------------------------------------------------------------------------- */

const PHONE = "+224 622414237";
const EMAIL = "barrytransferts@gmail.com";
const NAME = "Dalmitty Market Solution";
const MONOGRAM = "DM";

const SOCIALS_FR: SocialLink[] = [
  { label: "WhatsApp (Ismael Barry — PDG)", url: "https://wa.me/224622414237", type: "whatsapp" },
  { label: "Facebook", url: "https://www.facebook.com/share/1AD8B6QtEp/", type: "facebook" },
  { label: "LinkedIn", url: "https://linkedin.com/in/dalmitty", type: "linkedin" },
  { label: "Instagram", url: "https://instagram.com/dalmitty", type: "website" },
  { label: "Site web", url: "https://groupe-dalmitty.com", type: "website" },
];
const SOCIALS_EN: SocialLink[] = [
  { label: "WhatsApp (Ismael Barry — CEO)", url: "https://wa.me/224622414237", type: "whatsapp" },
  { label: "Facebook", url: "https://www.facebook.com/share/1AD8B6QtEp/", type: "facebook" },
  { label: "LinkedIn", url: "https://linkedin.com/in/dalmitty", type: "linkedin" },
  { label: "Instagram", url: "https://instagram.com/dalmitty", type: "website" },
  { label: "Website", url: "https://groupe-dalmitty.com", type: "website" },
];
const SOCIALS_PT: SocialLink[] = [
  { label: "WhatsApp (Ismael Barry — CEO)", url: "https://wa.me/224622414237", type: "whatsapp" },
  { label: "Facebook", url: "https://www.facebook.com/share/1AD8B6QtEp/", type: "facebook" },
  { label: "LinkedIn", url: "https://linkedin.com/in/dalmitty", type: "linkedin" },
  { label: "Instagram", url: "https://instagram.com/dalmitty", type: "website" },
  { label: "Website", url: "https://groupe-dalmitty.com", type: "website" },
];

/* ---------------------------- FRANÇAIS ------------------------------------- */

const SITE_FR: SiteData = {
  heroGradient,
  profile: {
    name: NAME,
    monogram: MONOGRAM,
    role: "Commerce de matériel électronique",
    tagline:
      "Importation et distribution de matériel électronique, en gros et au détail — livré partout en Afrique via nos partenaires chinois et américains.",
    bio: "Dalmitty Market Solution, dirigée par Ismael Barry, est une entreprise spécialisée dans le commerce de matériel électronique. Depuis notre siège de Conakry, en Guinée, nous approvisionnons particuliers, revendeurs et entreprises partout en Afrique. Grâce à notre réseau de partenaires vérifiés en Chine et aux États-Unis, nous garantissons un sourcing fiable, des prix justes et une livraison maîtrisée — du premier contact à la réception finale.",
    location: "Siège : Conakry (Kenien Centre Laye Kebe) — Livraison partout en Afrique",
    email: EMAIL,
    phone: PHONE,
    available: true,
  },
  nav: [
    { label: "À propos", href: "#apropos" },
    { label: "Produits", href: "#produits" },
    { label: "Atouts", href: "#atouts" },
    { label: "Process", href: "#process" },
    { label: "Témoignages", href: "#temoignages" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  stats: [
    { id: "experience", value: "15+", label: "Ans d'expérience" },
    { id: "clients", value: "6 000+", label: "Clients satisfaits" },
    { id: "references", value: "1 500+", label: "Références électronique" },
    { id: "pays", value: "20+", label: "Pays livrés en Afrique" },
  ],
  products: [
    { id: "smartphones", icon: "Smartphone", title: "Smartphones & tablettes", description: "Smartphones et tablettes des grandes marques, en gros et au détail, pour revendeurs, entreprises et particuliers.", tags: ["Gros", "Détail", "Marques"] },
    { id: "tv-multimedia", icon: "Tv", title: "TV & multimédia", description: "Téléviseurs, chaînes hi-fi, son et vidéo pour la maison, la boutique et l'hôtellerie.", tags: ["TV", "Son", "Vidéo"] },
    { id: "informatique", icon: "Laptop", title: "Ordinateurs & bureautique", description: "Ordinateurs portables, de bureau, accessoires et matériel bureautique pour professionnels et étudiants.", tags: ["PC", "Bureautique", "Pro"] },
    { id: "electromenager", icon: "Refrigerator", title: "Électroménager", description: "Réfrigérateurs, cuisinières, climatiseurs et petit électroménager, source et livrés partout en Afrique.", tags: ["Maison", "Cuisine", "Confort"] },
    { id: "connectique", icon: "Cable", title: "Accessoires & connectique", description: "Câbles, chargeurs, coques, écouteurs et accessoires connectés en grandes quantités pour revendeurs.", tags: ["Accessoires", "Gros", "Connectique"] },
    { id: "sourcing", icon: "Globe", title: "Sourcing sur-mesure (Chine & USA)", description: "Un produit spécifique ? Nous le sourçons via nos partenaires chinois et américains, du devis à la livraison.", tags: ["Sur-mesure", "Chine", "USA"] },
  ],
  why: [
    { id: "prix", icon: "BadgePercent", title: "Prix justes & transparents", description: "Des tarifs négociés au plus près de la source, sans frais cachés : vous savez exactement ce que vous payez." },
    { id: "delais", icon: "Timer", title: "Délais tenus", description: "Un suivi rigoureux de chaque commande, du fournisseur à la livraison, pour respecter les engagements annoncés." },
    { id: "partenaires", icon: "ShieldCheck", title: "Partenaires chinois & américains vérifiés", description: "Un réseau de fournisseurs sérieux en Chine et aux États-Unis, audités régulièrement, pour limiter les risques." },
    { id: "afrique", icon: "Truck", title: "Livraison partout en Afrique", description: "Depuis Conakry, nous expédions dans toute l'Afrique via nos partenaires logistiques, avec un suivi complet." },
  ],
  steps: [
    { id: "brief", step: "01", title: "Brief & besoin", description: "On échange sur vos besoins en matériel, les quantités, votre budget et vos délais souhaités." },
    { id: "sourcing", step: "02", title: "Sourcing (Chine & USA) & devis", description: "Nous sélectionnons les meilleurs fournisseurs parmi nos partenaires et vous remettons un devis clair." },
    { id: "commande", step: "03", title: "Commande & contrôle qualité", description: "Passage de commande, contrôle des produits avant expédition et suivi de l'acheminement en temps réel." },
    { id: "livraison", step: "04", title: "Livraison en Afrique & après-vente", description: "Réception, livraison finale partout en Afrique et accompagnement pour toute question ou réclamation." },
  ],
  testimonials: [
    { id: "t1", quote: "J'ai commandé 50 smartphones pour ma boutique. Livrés en 5 jours depuis Conakry, qualité au rendez-vous. Service vraiment pro.", author: "Amina C.", role: "Revendeuse — Conakry, Guinée", initials: "AC" },
    { id: "t2", quote: "Sourcing de composants via leurs partenaires chinois : prix imbattables et délais respectés. Un partenaire fiable pour mon activité d'import.", author: "Yao K.", role: "Importateur — Abidjan, Côte d'Ivoire", initials: "YK" },
    { id: "t3", quote: "TV et postes multimédia pour mon hôtel, expédiés depuis les États-Unis. Le PDG m'a suivi personnellement du début à la fin. Ultra-pro.", author: "Chidi O.", role: "Gérant hôtelier — Lagos, Nigeria", initials: "CO" },
  ],
  faq: [
    { id: "q1", question: "Quels sont les délais de livraison ?", answer: "Produit en stock à Conakry : 24 à 72 h. Produit sourcé via nos partenaires chinois ou américains : 2 à 4 semaines. Un délai précis est indiqué sur chaque devis, selon votre pays de destination en Afrique." },
    { id: "q2", question: "Livrez-vous en dehors de la Guinée ?", answer: "Oui. Nous livrons partout en Afrique via nos partenaires logistiques. Les frais de transport sont calculés selon la destination et inclus dans le devis." },
    { id: "q3", question: "Acceptez-vous les commandes en gros ?", answer: "Oui. La distribution de gros est au cœur de notre activité, avec des tarifs dégressifs selon les quantités et un approvisionnement régulier en matériel électronique." },
    { id: "q4", question: "Quels modes de paiement acceptez-vous ?", answer: "Espèces, virement bancaire, mobile money et Wave. Pour les commandes sur-mesure, un acompte est demandé à la commande." },
    { id: "q5", question: "Que se passe-t-il si un produit est défectueux ?", answer: "Un contrôle qualité est effectué avant expédition. En cas de défaut constaté à la réception, un échange ou un remboursement est organisé selon les conditions du devis et la garantie du produit." },
    { id: "q6", question: "Puis-je contacter directement le PDG ?", answer: "Oui. Vous pouvez joindre directement Ismael Barry, PDG, sur WhatsApp au +224 622414237 pour toute demande ou commande." },
  ],
  socials: SOCIALS_FR,
};

const UI_FR: UIStrings = {
  trust: [
    { label: "15+ ans d'expérience" },
    { label: "Livraison en Afrique" },
    { label: "Partenaires Chine & USA" },
  ],
  hero: {
    available: "Disponible pour de nouvelles commandes",
    ctaPrimary: "Découvrir mes produits",
    ctaSecondary: "Demander un devis", facebook: "Suivez-nous sur Facebook",
    scrollAria: "Faire défiler vers les chiffres clés",
  },
  about: { eyebrow: "À propos", title: "Un commerçant engagé, des partenaires fiables", ceoLine: "Ismael Barry — PDG, Dalmitty Market Solution" },
  products: { eyebrow: "Produits & services", title: "Ce que je propose", subtitle: "De l'importation à la livraison, une offre complète pour les particuliers et les professionnels." },
  why: { eyebrow: "Pourquoi me choisir", title: "Mes engagements" },
  process: { eyebrow: "Process", title: "Comment on travaille ensemble", subtitle: "Un cheminement clair en quatre étapes, du brief à la livraison.", track: { title: "Suivi de commande en temps réel", ref: "Réf. commande", eta: "Livraison estimée", updated: "Dernière mise à jour : il y a 12 minutes", stages: ["Confirmée", "En sourcing", "En transit", "Livraison"] } },
  testimonials: { eyebrow: "Témoignages", title: "Ils me font confiance", ratingAria: "Note 5 sur 5" },
  faq: { eyebrow: "FAQ", title: "Questions fréquentes" },
  cta: { title: "Prêt à passer commande ?", text: "Décrivez votre besoin : je vous remets un devis clair et chiffré sous 24 h.", button: "Demander mon devis", whatsapp: "WhatsApp direct au PDG" },
  contact: { title: "Demande de devis", subtitle: "Une commande, un devis ou un renseignement ? Écrivez-moi, je réponds sous 24 h.", whatsapp: "Contacter directement le PDG sur WhatsApp" },
  form: {
    name: "Nom", namePlaceholder: "Votre nom",
    email: "E-mail", emailPlaceholder: "vous@exemple.com",
    subject: "Sujet (optionnel)", subjectPlaceholder: "Objet de votre message",
    message: "Message", messagePlaceholder: "Décrivez votre projet ou votre demande...",
    honeypotAria: "Champ anti-spam, laissez vide",
    submit: "Envoyer ma demande", sending: "Envoi en cours...",
    errors: { name: "Veuillez saisir au moins 2 caractères.", email: "Adresse e-mail invalide.", message: "Votre message doit contenir au moins 10 caractères." },
    fallbackError: "Impossible d'envoyer le message. Vérifiez votre connexion.", fallbackSuccess: "Message envoyé avec succès.",
  },
  header: { cta: "Me contacter", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu" },
  footer: { socialsAria: "Réseaux sociaux", rights: "Tous droits réservés." },
  whatsapp: { aria: "Contacter le PDG sur WhatsApp", sr: "WhatsApp" },
  language: { aria: "Changer de langue", label: "Langue" },
};

/* ---------------------------- ANGLAIS -------------------------------------- */

const SITE_EN: SiteData = {
  heroGradient,
  profile: {
    name: NAME,
    monogram: MONOGRAM,
    role: "Electronics trading",
    tagline: "Import and distribution of electronics, wholesale and retail — delivered across Africa through our Chinese and American partners.",
    bio: "Dalmitty Market Solution, led by Ismael Barry, is a company specialized in electronics trading. From our headquarters in Conakry, Guinea, we supply individuals, resellers and businesses across Africa. Thanks to our network of verified partners in China and the United States, we guarantee reliable sourcing, fair prices and controlled delivery — from first contact to final receipt.",
    location: "Headquarters: Conakry (Kenien Centre Laye Kebe) — Delivery across Africa",
    email: EMAIL,
    phone: PHONE,
    available: true,
  },
  nav: [
    { label: "About", href: "#apropos" },
    { label: "Products", href: "#produits" },
    { label: "Strengths", href: "#atouts" },
    { label: "Process", href: "#process" },
    { label: "Testimonials", href: "#temoignages" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  stats: [
    { id: "experience", value: "15+", label: "Years of experience" },
    { id: "clients", value: "6 000+", label: "Satisfied clients" },
    { id: "references", value: "1 500+", label: "Electronics references" },
    { id: "pays", value: "20+", label: "African countries delivered" },
  ],
  products: [
    { id: "smartphones", icon: "Smartphone", title: "Smartphones & tablets", description: "Smartphones and tablets from major brands, wholesale and retail, for resellers, businesses and individuals.", tags: ["Wholesale", "Retail", "Brands"] },
    { id: "tv-multimedia", icon: "Tv", title: "TV & multimedia", description: "Televisions, hi-fi systems, sound and video for the home, the shop and hospitality.", tags: ["TV", "Sound", "Video"] },
    { id: "informatique", icon: "Laptop", title: "Computers & office", description: "Laptops, desktops, accessories and office equipment for professionals and students.", tags: ["PC", "Office", "Pro"] },
    { id: "electromenager", icon: "Refrigerator", title: "Home appliances", description: "Refrigerators, stoves, air conditioners and small appliances, sourced and delivered across Africa.", tags: ["Home", "Kitchen", "Comfort"] },
    { id: "connectique", icon: "Cable", title: "Accessories & connectivity", description: "Cables, chargers, cases, earphones and connected accessories in large quantities for resellers.", tags: ["Accessories", "Wholesale", "Connectivity"] },
    { id: "sourcing", icon: "Globe", title: "Custom sourcing (China & USA)", description: "Looking for a specific product? We source it through our Chinese and American partners, from quote to delivery.", tags: ["Custom", "China", "USA"] },
  ],
  why: [
    { id: "prix", icon: "BadgePercent", title: "Fair & transparent prices", description: "Prices negotiated as close to the source as possible, with no hidden fees: you know exactly what you pay." },
    { id: "delais", icon: "Timer", title: "Deadlines met", description: "Rigorous tracking of every order, from supplier to delivery, to honor the commitments we announce." },
    { id: "partenaires", icon: "ShieldCheck", title: "Verified Chinese & American partners", description: "A network of serious suppliers in China and the United States, audited regularly, to limit risk." },
    { id: "afrique", icon: "Truck", title: "Delivery across Africa", description: "From Conakry, we ship throughout Africa via our logistics partners, with full tracking." },
  ],
  steps: [
    { id: "brief", step: "01", title: "Brief & needs", description: "We discuss your equipment needs, quantities, budget and desired timelines." },
    { id: "sourcing", step: "02", title: "Sourcing (China & USA) & quote", description: "We select the best suppliers among our partners and give you a clear quote." },
    { id: "commande", step: "03", title: "Order & quality control", description: "Order placement, product inspection before shipping and real-time tracking of the shipment." },
    { id: "livraison", step: "04", title: "Delivery in Africa & after-sales", description: "Receipt, final delivery across Africa and support for any question or claim." },
  ],
  testimonials: [
    { id: "t1", quote: "I ordered 50 smartphones for my shop. Delivered in 5 days from Conakry, quality as promised. Truly professional service.", author: "Amina C.", role: "Reseller — Conakry, Guinea", initials: "AC" },
    { id: "t2", quote: "Sourcing components through their Chinese partners: unbeatable prices and deadlines met. A reliable partner for my import business.", author: "Yao K.", role: "Importer — Abidjan, Côte d'Ivoire", initials: "YK" },
    { id: "t3", quote: "TVs and media systems for my hotel, shipped from the United States. The CEO personally followed up from start to finish. Ultra-pro.", author: "Chidi O.", role: "Hotel manager — Lagos, Nigeria", initials: "CO" },
  ],
  faq: [
    { id: "q1", question: "What are the delivery times?", answer: "In-stock item in Conakry: 24 to 72 hours. Item sourced through our Chinese or American partners: 2 to 4 weeks. A precise timeframe is shown on each quote, depending on your destination country in Africa." },
    { id: "q2", question: "Do you deliver outside Guinea?", answer: "Yes. We deliver across Africa via our logistics partners. Shipping fees are calculated based on the destination and included in the quote." },
    { id: "q3", question: "Do you accept wholesale orders?", answer: "Yes. Wholesale distribution is at the core of our business, with volume-based pricing and a steady supply of electronics." },
    { id: "q4", question: "Which payment methods do you accept?", answer: "Cash, bank transfer, mobile money and Wave. For custom orders, a deposit is required at the time of ordering." },
    { id: "q5", question: "What happens if a product is defective?", answer: "A quality check is performed before shipping. If a defect is found on receipt, an exchange or refund is arranged according to the quote's terms and the product's warranty." },
    { id: "q6", question: "Can I contact the CEO directly?", answer: "Yes. You can reach Ismael Barry, CEO, directly on WhatsApp at +224 622414237 for any request or order." },
  ],
  socials: SOCIALS_EN,
};

const UI_EN: UIStrings = {
  trust: [
    { label: "15+ years of experience" },
    { label: "Delivery across Africa" },
    { label: "Partners in China & USA" },
  ],
  hero: {
    available: "Available for new orders",
    ctaPrimary: "Explore our products",
    ctaSecondary: "Request a quote", facebook: "Follow us on Facebook",
    scrollAria: "Scroll down to the key figures",
  },
  about: { eyebrow: "About", title: "A committed trader, reliable partners", ceoLine: "Ismael Barry — CEO, Dalmitty Market Solution" },
  products: { eyebrow: "Products & services", title: "What we offer", subtitle: "From import to delivery, a complete offering for individuals and professionals." },
  why: { eyebrow: "Why choose us", title: "Our commitments" },
  process: { eyebrow: "Process", title: "How we work together", subtitle: "A clear four-step path, from brief to delivery.", track: { title: "Real-time order tracking", ref: "Order ref.", eta: "Estimated delivery", updated: "Last update: 12 minutes ago", stages: ["Confirmed", "Sourcing", "In transit", "Delivery"] } },
  testimonials: { eyebrow: "Testimonials", title: "They trust us", ratingAria: "Rated 5 out of 5" },
  faq: { eyebrow: "FAQ", title: "Frequently asked questions" },
  cta: { title: "Ready to place an order?", text: "Describe your need: we send you a clear, itemized quote within 24 hours.", button: "Request my quote", whatsapp: "WhatsApp the CEO directly" },
  contact: { title: "Quote request", subtitle: "An order, a quote or some information? Write to us, we reply within 24 hours.", whatsapp: "Contact the CEO directly on WhatsApp" },
  form: {
    name: "Name", namePlaceholder: "Your name",
    email: "Email", emailPlaceholder: "you@example.com",
    subject: "Subject (optional)", subjectPlaceholder: "Subject of your message",
    message: "Message", messagePlaceholder: "Describe your project or request...",
    honeypotAria: "Anti-spam field, leave empty",
    submit: "Send my request", sending: "Sending...",
    errors: { name: "Please enter at least 2 characters.", email: "Invalid email address.", message: "Your message must contain at least 10 characters." },
    fallbackError: "Unable to send the message. Check your connection.", fallbackSuccess: "Message sent successfully.",
  },
  header: { cta: "Contact me", openMenu: "Open menu", closeMenu: "Close menu" },
  footer: { socialsAria: "Social media", rights: "All rights reserved." },
  whatsapp: { aria: "Contact the CEO on WhatsApp", sr: "WhatsApp" },
  language: { aria: "Change language", label: "Language" },
};

/* ---------------------------- PORTUGAIS ----------------------------------- */

const SITE_PT: SiteData = {
  heroGradient,
  profile: {
    name: NAME,
    monogram: MONOGRAM,
    role: "Comércio de material eletrónico",
    tagline: "Importação e distribuição de material eletrónico, por grosso e a retalho — entregue em toda a África através dos nossos parceiros chineses e americanos.",
    bio: "A Dalmitty Market Solution, liderada por Ismael Barry, é uma empresa especializada no comércio de material eletrónico. A partir da nossa sede em Conakry, Guiné, abastecemos particulares, revendedores e empresas em toda a África. Graças à nossa rede de parceiros verificados na China e nos Estados Unidos, garantimos sourcing fiável, preços justos e entrega controlada — do primeiro contacto à receção final.",
    location: "Sede: Conakry (Kenien Centre Laye Kebe) — Entrega em toda a África",
    email: EMAIL,
    phone: PHONE,
    available: true,
  },
  nav: [
    { label: "Sobre", href: "#apropos" },
    { label: "Produtos", href: "#produits" },
    { label: "Vantagens", href: "#atouts" },
    { label: "Processo", href: "#process" },
    { label: "Testemunhos", href: "#temoignages" },
    { label: "FAQ", href: "#faq" },
    { label: "Contacto", href: "#contact" },
  ],
  stats: [
    { id: "experience", value: "15+", label: "Anos de experiência" },
    { id: "clients", value: "6 000+", label: "Clientes satisfeitos" },
    { id: "references", value: "1 500+", label: "Referências de eletrónica" },
    { id: "pays", value: "20+", label: "Países africanos servidos" },
  ],
  products: [
    { id: "smartphones", icon: "Smartphone", title: "Smartphones & tablets", description: "Smartphones e tablets das grandes marcas, por grosso e a retalho, para revendedores, empresas e particulares.", tags: ["Grosso", "Retalho", "Marcas"] },
    { id: "tv-multimedia", icon: "Tv", title: "TV & multimédia", description: "Televisores, cadeias hi-fi, som e vídeo para a casa, a loja e a hotelaria.", tags: ["TV", "Som", "Vídeo"] },
    { id: "informatique", icon: "Laptop", title: "Computadores & escritório", description: "Portáteis, computadores de secretária, acessórios e material de escritório para profissionais e estudantes.", tags: ["PC", "Escritório", "Pro"] },
    { id: "electromenager", icon: "Refrigerator", title: "Eletrodomésticos", description: "Frigoríficos, fogões, ar condicionado e pequenos eletrodomésticos, sourcing e entrega em toda a África.", tags: ["Casa", "Cozinha", "Conforto"] },
    { id: "connectique", icon: "Cable", title: "Acessórios & conectividade", description: "Cabos, carregadores, capas, auriculares e acessórios conectados em grandes quantidades para revendedores.", tags: ["Acessórios", "Grosso", "Conectividade"] },
    { id: "sourcing", icon: "Globe", title: "Sourcing à medida (China & EUA)", description: "Um produto específico? Nós procuramos através dos nossos parceiros chineses e americanos, do orçamento à entrega.", tags: ["À medida", "China", "EUA"] },
  ],
  why: [
    { id: "prix", icon: "BadgePercent", title: "Preços justos & transparentes", description: "Preços negociados o mais perto da fonte, sem taxas ocultas: sabe exatamente o que paga." },
    { id: "delais", icon: "Timer", title: "Prazos cumpridos", description: "Acompanhamento rigoroso de cada encomenda, do fornecedor à entrega, para honrar os compromissos anunciados." },
    { id: "partenaires", icon: "ShieldCheck", title: "Parceiros chineses & americanos verificados", description: "Uma rede de fornecedores sérios na China e nos Estados Unidos, auditados regularmente, para limitar os riscos." },
    { id: "afrique", icon: "Truck", title: "Entrega em toda a África", description: "A partir de Conakry, enviamos para toda a África através dos nossos parceiros logísticos, com acompanhamento completo." },
  ],
  steps: [
    { id: "brief", step: "01", title: "Brief & necessidades", description: "Conversamos sobre as suas necessidades de material, quantidades, orçamento e prazos desejados." },
    { id: "sourcing", step: "02", title: "Sourcing (China & EUA) & orçamento", description: "Selecionamos os melhores fornecedores entre os nossos parceiros e entregamos-lhe um orçamento claro." },
    { id: "commande", step: "03", title: "Encomenda & controlo de qualidade", description: "Passagem da encomenda, controlo dos produtos antes do envio e acompanhamento do transporte em tempo real." },
    { id: "livraison", step: "04", title: "Entrega em África & pós-venda", description: "Receção, entrega final em toda a África e acompanhamento para qualquer questão ou reclamação." },
  ],
  testimonials: [
    { id: "t1", quote: "Encomendei 50 smartphones para a minha loja. Entregues em 5 dias desde Conakry, com a qualidade prometida. Serviço verdadeiramente profissional.", author: "Amina C.", role: "Revendedora — Conakry, Guiné", initials: "AC" },
    { id: "t2", quote: "Sourcing de componentes através dos parceiros chineses: preços imbatíveis e prazos cumpridos. Um parceiro fiável para a minha atividade de importação.", author: "Yao K.", role: "Importador — Abidjan, Costa do Marfim", initials: "YK" },
    { id: "t3", quote: "TVs e sistemas de multimédia para o meu hotel, enviados dos Estados Unidos. O CEO acompanhou-me pessoalmente do início ao fim. Ultra-profissional.", author: "Chidi O.", role: "Gerente de hotel — Lagos, Nigéria", initials: "CO" },
  ],
  faq: [
    { id: "q1", question: "Quais são os prazos de entrega?", answer: "Artigo em stock em Conakry: 24 a 72 h. Artigo procurado através dos nossos parceiros chineses ou americanos: 2 a 4 semanas. Um prazo preciso é indicado em cada orçamento, conforme o país de destino em África." },
    { id: "q2", question: "Fazem entregas fora da Guiné?", answer: "Sim. Entregamos em toda a África através dos nossos parceiros logísticos. Os custos de transporte são calculados conforme o destino e incluídos no orçamento." },
    { id: "q3", question: "Aceitam encomendas por grosso?", answer: "Sim. A distribuição por grosso está no centro da nossa atividade, com preços escalonados conforme as quantidades e um abastecimento regular de material eletrónico." },
    { id: "q4", question: "Que formas de pagamento aceitam?", answer: "Numerário, transferência bancária, mobile money e Wave. Para encomendas à medida, é pedido um sinal no momento da encomenda." },
    { id: "q5", question: "O que acontece se um produto tiver defeito?", answer: "Um controlo de qualidade é feito antes do envio. Em caso de defeito detetado na receção, organiza-se uma troca ou reembolso conforme as condições do orçamento e a garantia do produto." },
    { id: "q6", question: "Posso contactar diretamente o CEO?", answer: "Sim. Pode contactar diretamente Ismael Barry, CEO, no WhatsApp +224 622414237 para qualquer pedido ou encomenda." },
  ],
  socials: SOCIALS_PT,
};

const UI_PT: UIStrings = {
  trust: [
    { label: "15+ anos de experiência" },
    { label: "Entrega em toda a África" },
    { label: "Parceiros China & EUA" },
  ],
  hero: {
    available: "Disponível para novas encomendas",
    ctaPrimary: "Descobrir os nossos produtos",
    ctaSecondary: "Pedir um orçamento", facebook: "Siga-nos no Facebook",
    scrollAria: "Descer até aos números-chave",
  },
  about: { eyebrow: "Sobre", title: "Um comerciante empenhado, parceiros fiáveis", ceoLine: "Ismael Barry — CEO, Dalmitty Market Solution" },
  products: { eyebrow: "Produtos & serviços", title: "O que oferecemos", subtitle: "Da importação à entrega, uma oferta completa para particulares e profissionais." },
  why: { eyebrow: "Porquê escolher-nos", title: "Os nossos compromissos" },
  process: { eyebrow: "Processo", title: "Como trabalhamos juntos", subtitle: "Um percurso claro em quatro etapas, do briefing à entrega.", track: { title: "Acompanhamento da encomenda em tempo real", ref: "Ref. encomenda", eta: "Entrega estimada", updated: "Última atualização: há 12 minutos", stages: ["Confirmado", "Em sourcing", "Em trânsito", "Entrega"] } },
  testimonials: { eyebrow: "Testemunhos", title: "Confiam em nós", ratingAria: "Avaliação 5 de 5" },
  faq: { eyebrow: "FAQ", title: "Perguntas frequentes" },
  cta: { title: "Pronto para fazer a encomenda?", text: "Descreva a sua necessidade: enviamos-lhe um orçamento claro e detalhado em 24 h.", button: "Pedir o meu orçamento", whatsapp: "WhatsApp direto ao CEO" },
  contact: { title: "Pedido de orçamento", subtitle: "Uma encomenda, um orçamento ou uma informação? Escreva-nos, respondemos em 24 h.", whatsapp: "Contactar diretamente o CEO no WhatsApp" },
  form: {
    name: "Nome", namePlaceholder: "O seu nome",
    email: "E-mail", emailPlaceholder: "voce@exemplo.com",
    subject: "Assunto (opcional)", subjectPlaceholder: "Assunto da sua mensagem",
    message: "Mensagem", messagePlaceholder: "Descreva o seu projeto ou pedido...",
    honeypotAria: "Campo anti-spam, deixe vazio",
    submit: "Enviar o meu pedido", sending: "A enviar...",
    errors: { name: "Introduza pelo menos 2 caracteres.", email: "Endereço de e-mail inválido.", message: "A sua mensagem deve conter pelo menos 10 caracteres." },
    fallbackError: "Não foi possível enviar a mensagem. Verifique a ligação.", fallbackSuccess: "Mensagem enviada com sucesso.",
  },
  header: { cta: "Contactar-me", openMenu: "Abrir menu", closeMenu: "Fechar menu" },
  footer: { socialsAria: "Redes sociais", rights: "Todos os direitos reservados." },
  whatsapp: { aria: "Contactar o CEO no WhatsApp", sr: "WhatsApp" },
  language: { aria: "Mudar de idioma", label: "Idioma" },
};

/* -------------------------------------------------------------------------- */
/*  Accès                                                                       */
/* -------------------------------------------------------------------------- */

const SITES: Record<Locale, SiteData> = { fr: SITE_FR, en: SITE_EN, pt: SITE_PT };
const UIS: Record<Locale, UIStrings> = { fr: UI_FR, en: UI_EN, pt: UI_PT };

export function getSiteData(locale: Locale): SiteData {
  return SITES[locale] ?? SITES.fr;
}

export function getUiStrings(locale: Locale): UIStrings {
  return UIS[locale] ?? UIS.fr;
}