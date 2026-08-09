import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Sparkles,
  Quote,
  Star,
  Check,
  ChevronDown,
  Package,
  Smartphone,
  Tv,
  Laptop,
  Refrigerator,
  Cable,
  Globe,
  PackageSearch,
  BadgePercent,
  Timer,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

import {
  profile,
  stats,
  products,
  why,
  steps,
  testimonials,
  faq,
} from "@/data/portfolio";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/contact";
import { HeroGradient } from "@/components/hero-gradient";
import { Showcase } from "@/components/showcase-3d";
import { LiquidLogo } from "@/components/liquid-logo";
import { StatCounter } from "@/components/stat-counter";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.tagline,
};

/* -------------------------------------------------------------------------- */
/*  Tables d'icônes (nom stocké en données -> composant Lucide)                 */
/* -------------------------------------------------------------------------- */

const PRODUCT_ICONS: Record<string, LucideIcon> = {
  Smartphone,
  Tv,
  Laptop,
  Refrigerator,
  Cable,
  Globe,
  PackageSearch,
};

const WHY_ICONS: Record<string, LucideIcon> = {
  BadgePercent,
  Timer,
  ShieldCheck,
  Truck,
};

/* -------------------------------------------------------------------------- */
/*  Sous-composant : en-tête de section                                          */
/* -------------------------------------------------------------------------- */

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-500">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="scroll-mt-24 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-slate-600 dark:text-slate-400">{subtitle}</p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                        */
/* -------------------------------------------------------------------------- */

export default function HomePage() {
  // Trois signaux de confiance affichés en pastilles glass dans le Hero.
  const trustPills = [
    { icon: Star, label: "15+ ans d'expérience" },
    { icon: Truck, label: "Livraison en Afrique" },
    { icon: Globe, label: "Partenaires Chine & USA" },
  ];

  return (
    <>
      <Header />

      <main id="apropos">
        {/* ---------------------------------------------------------------- */}
        {/*  HERO — plein écran immersif sur ShaderGradient                   */}
        {/* ---------------------------------------------------------------- */}
        <section className="relative isolate flex min-h-screen items-center overflow-hidden">
          {/* Arrière-plan : gradient 3D animé (ShaderGradient) + fallback CSS. */}
          <HeroGradient />
          {/* Voile d'obscurcissement pour la lisibilité du texte. */}
          <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />

          <div className="reveal-up relative z-10 mx-auto w-full max-w-6xl px-4 py-28 sm:px-6 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-3xl text-center">
              {/* Badge de disponibilité */}
              {profile.available && (
                <span className="glass glass-pill mb-7 inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Disponible pour de nouvelles commandes
                </span>
              )}

              {/* Monogramme liquide XL */}
              <div className="mb-6 flex justify-center">
                <LiquidLogo as="span" size={104} />
              </div>

              <h1 className="text-gradient-gold text-5xl font-bold tracking-tight drop-shadow-sm sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <p className="mt-4 text-xl font-semibold text-amber-300 sm:text-2xl">
                {profile.role}
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-base text-slate-200 sm:text-lg">
                {profile.tagline}
              </p>

              {/* Coordonnées rapides */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  {profile.location}
                </span>
                {profile.phone && (
                  <a
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    {profile.phone}
                  </a>
                )}
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  {profile.email}
                </a>
              </div>

              {/* CTA */}
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#produits"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-900/30 transition-all hover:bg-amber-500 hover:shadow-amber-700/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                >
                  Découvrir mes produits
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="glass glass-pill inline-flex items-center justify-center px-7 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-white/80 dark:text-white dark:hover:bg-white/10"
                >
                  Demander un devis
                </a>
              </div>

              {/* Pastilles de confiance (glass) */}
              <ul className="mt-10 flex flex-wrap items-center justify-center gap-3">
                {trustPills.map((pill) => (
                  <li
                    key={pill.label}
                    className="glass glass-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200"
                  >
                    <pill.icon className="h-4 w-4 text-amber-500" aria-hidden="true" />
                    {pill.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Indicateur de défilement */}
          <div className="absolute inset-x-0 bottom-6 flex justify-center">
            <a
              href="#chiffres"
              className="text-slate-300 transition-colors hover:text-white"
              aria-label="Faire défiler vers les chiffres clés"
            >
              <ArrowDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  CHIFFRES CLÉS — compteurs animés                                 */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="chiffres"
          aria-label="Chiffres clés"
          className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.id} className="text-center">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <StatCounter
                      value={stat.value}
                      className="block text-4xl font-bold tracking-tight text-gradient-gold sm:text-5xl"
                    />
                    <span className="mt-1 block text-sm text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  À PROPOS                                                         */}
        {/* ---------------------------------------------------------------- */}
        <section className="mx-auto max-w-3xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="À propos"
            title="Un commerçant engagé, des partenaires fiables"
          />
          <div className="glass glass-card glass-gold p-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:p-8">
            <p>{profile.bio}</p>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                IB
              </span>
              Ismael Barry — PDG, Groupe Dalmitty &amp; Co
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  PRODUITS / DOMAINES D'ACTIVITÉ                                   */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="produits"
          aria-labelledby="produits-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
        >
          <SectionHeading
            id="produits-title"
            eyebrow="Produits & services"
            title="Ce que je propose"
            subtitle="De l'importation à la livraison, une offre complète pour les particuliers et les professionnels."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => {
              const Icon = PRODUCT_ICONS[product.icon] ?? Package;
              const featured = i === 0;
              return (
                <article
                  key={product.id}
                  className={`glass glass-card flex flex-col p-6 transition-transform duration-200 hover:-translate-y-1.5 ${
                    featured ? "glass-gold" : ""
                  }`}
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-600/10 text-amber-600 dark:bg-amber-500/10 dark:text-amber-500">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {product.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
                    {product.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  SHOWCASE 3D — scène commerce immersive                           */}
        {/* ---------------------------------------------------------------- */}
        <Showcase />

        {/* ---------------------------------------------------------------- */}
        {/*  ATOUTS                                                           */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="atouts"
          aria-labelledby="atouts-title"
          className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
            <SectionHeading
              id="atouts-title"
              eyebrow="Pourquoi me choisir"
              title="Mes engagements"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {why.map((item) => {
                const Icon = WHY_ICONS[item.icon] ?? Check;
                return (
                  <article key={item.id} className="glass glass-card p-6">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  PROCESS — étapes reliées                                         */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="process"
          aria-labelledby="process-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
        >
          <SectionHeading
            id="process-title"
            eyebrow="Process"
            title="Comment on travaille ensemble"
            subtitle="Un cheminement clair en quatre étapes, du brief à la livraison."
          />
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Ligne de liaison dorée (desktop) */}
            <div
              className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-amber-600/0 via-amber-600/40 to-amber-600/0 lg:block"
              aria-hidden="true"
            />
            {steps.map((step) => (
              <li key={step.id} className="glass glass-card relative p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-600 text-sm font-bold text-white shadow-lg shadow-amber-900/20">
                  {step.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  TÉMOIGNAGES                                                      */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="temoignages"
          aria-labelledby="temoignages-title"
          className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
            <SectionHeading
              id="temoignages-title"
              eyebrow="Témoignages"
              title="Ils me font confiance"
            />
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t.id}
                  className="glass glass-card flex h-full flex-col p-6"
                >
                  <Quote
                    className="h-8 w-8 text-amber-600 dark:text-amber-500"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {t.quote}
                  </blockquote>
                  <div
                    className="mt-5 flex items-center gap-1 text-amber-500"
                    aria-label="Note 5 sur 5"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-600 text-sm font-bold text-white">
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                        {t.author}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        {t.role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  FAQ                                                              */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="mx-auto max-w-3xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
        >
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title="Questions fréquentes"
          />
          <div className="space-y-3">
            {faq.map((item) => (
              <details
                key={item.id}
                className="glass glass-card group p-4 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-900 dark:text-white">
                  {item.question}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-amber-600 transition-transform group-open:rotate-180 dark:text-amber-500"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  BANDE CTA dégradée commerce                                       */}
        {/* ---------------------------------------------------------------- */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="cta-band relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Prêt à passer commande ?
              </h2>
              <p className="mt-3 text-amber-100/90">
                Décrivez votre besoin : je vous remets un devis clair et chiffré
                sous 24&nbsp;h.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-amber-700 shadow-lg transition-colors hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-white/60"
                >
                  Demander mon devis
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {profile.phone && (
                  <a
                    href={`https://wa.me/${profile.phone.replace(
                      /[^\d]/g,
                      ""
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-pill inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp direct au PDG
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*  CONTACT                                                          */}
        {/* ---------------------------------------------------------------- */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}