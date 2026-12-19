"use client";

/**
 * Corps de la page d'accueil, rendu côté client pour pouvoir consommer la
 * langue courante (`useLocale`). Les métadonnées SEO restent dans
 * `app/page.tsx` (serveur, français canonique).
 */

import type { CSSProperties } from "react";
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

/**
 * Icône Facebook (les icônes de marques n'existent plus dans lucide-react —
 * même forme que l'icône du footer, pour rester cohérent).
 */
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.12 11.93v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8v8.44C19.61 23.08 24 18.09 24 12.07z" />
  </svg>
);

/** Page Facebook officielle de Dalmitty Market Solution. */
const FACEBOOK_URL = "https://www.facebook.com/share/1AD8B6QtEp/";

import { useLocale } from "@/lib/i18n";
import { useReveal } from "@/lib/use-reveal";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/contact";
import { HeroGradient } from "@/components/hero-gradient";
import { Showcase } from "@/components/showcase-3d";
import { LogoDalmitty } from "@/components/logo-dalmitty";
import { StatCounter } from "@/components/stat-counter";

/* -------------------------------------------------------------------------- */
/*  Tables d'icônes (nom stocké en données -> composant Lucide)                */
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

/* Photos produits (Unsplash, auto-hébergées dans /public/img). */
const PRODUCT_IMAGES: Record<string, string> = {
  smartphones: "/img/produit-smartphones.jpg",
  "tv-multimedia": "/img/produit-tv.jpg",
  informatique: "/img/produit-informatique.jpg",
  electromenager: "/img/produit-electromenager.jpg",
  connectique: "/img/produit-connectique.jpg",
  sourcing: "/img/produit-sourcing.jpg",
};

const WHY_ICONS: Record<string, LucideIcon> = {
  BadgePercent,
  Timer,
  ShieldCheck,
  Truck,
};

// Icônes des pastilles de confiance (ordre fixe : expérience, livraison, partenaires).
const TRUST_ICONS: LucideIcon[] = [Star, Truck, Globe];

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
    <div className="reveal mx-auto mb-12 max-w-2xl text-center">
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

export function HomeContent() {
  const { site, ui } = useLocale();
  const { profile, stats, products, why, steps, testimonials, faq } = site;

  const trustPills = ui.trust.map((t, i) => ({
    icon: TRUST_ICONS[i] ?? Star,
    label: t.label,
  }));

  // Apparition en douceur des sections/cartes au scroll (stagger par --rv-delay).
  useReveal();

  return (
    <>
      <Header />

      <main id="apropos">
        {/* HERO */}
        <section className="relative isolate flex min-h-screen items-center overflow-hidden">
          <HeroGradient />
          <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />

          <div className="reveal-up relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-3xl text-center">
              {profile.available && (
                <span className="glass glass-pill mb-7 inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {ui.hero.available}
                </span>
              )}

              <div className="mb-6 flex justify-center">
                <LogoDalmitty className="h-28 w-auto drop-shadow-lg sm:h-36" />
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

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#produits"
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-amber-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-900/30 transition-all hover:bg-amber-500 hover:shadow-amber-700/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                >
                  {ui.hero.ctaPrimary}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="glass glass-pill inline-flex items-center justify-center px-7 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-white/80 dark:text-white dark:hover:bg-white/10"
                >
                  {ui.hero.ctaSecondary}
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass glass-pill inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-white/80 dark:text-white dark:hover:bg-white/10"
                >
                  <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
                  {ui.hero.facebook}
                </a>
              </div>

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

          <div className="absolute inset-x-0 bottom-6 flex justify-center">
            <a
              href="#chiffres"
              className="text-slate-300 transition-colors hover:text-white"
              aria-label={ui.hero.scrollAria}
            >
              <ArrowDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* CHIFFRES CLÉS */}
        <section
          id="chiffres"
          aria-label="Key figures"
          className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  style={{ "--rv-delay": `${stats.indexOf(stat) * 90}ms` } as CSSProperties}
                  className="reveal text-center"
                >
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

        {/* À PROPOS */}
        <section className="mx-auto max-w-3xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading eyebrow={ui.about.eyebrow} title={ui.about.title} />
          <div className="reveal glass glass-card glass-gold p-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:p-8">
            <img
              src="/img/logo-enseigne.jpg"
              alt="Enseigne 3D DAL-MITTY Market Solution"
              loading="lazy"
              className="mb-5 w-full rounded-2xl object-cover shadow-lg"
            />
            <p>{profile.bio}</p>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                IB
              </span>
              {ui.about.ceoLine}
            </p>
          </div>
        </section>

        {/* PRODUITS */}
        <section
          id="produits"
          aria-labelledby="produits-title"
          className="ambient mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading
            id="produits-title"
            eyebrow={ui.products.eyebrow}
            title={ui.products.title}
            subtitle={ui.products.subtitle}
          />
          <div className="relative grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => {
              const Icon = PRODUCT_ICONS[product.icon] ?? Package;
              const featured = i === 0;
              return (
                <article
                  key={product.id}
                  style={{ "--rv-delay": `${i * 70}ms` } as CSSProperties}
                  className={`reveal glass glass-card group flex flex-col overflow-hidden pb-6 transition-transform duration-200 hover:-translate-y-1.5 ${
                    featured ? "glass-gold hover-gold" : "hover-emerald"
                  }`}
                >
                  <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
                    <img
                      src={PRODUCT_IMAGES[product.id] ?? "/img/produit-sourcing.jpg"}
                      alt={product.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-slate-950/10 to-transparent"
                      aria-hidden="true"
                    />
                    <div
                      className={`absolute bottom-3 left-3 inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-lg backdrop-blur ${
                        featured
                          ? "bg-amber-500/95 text-white"
                          : "bg-white/85 text-amber-700 dark:bg-slate-900/85 dark:text-amber-400"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="px-6">
                    <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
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
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SHOWCASE 3D */}
        <Showcase />

        {/* ATOUTS */}
        <section
          id="atouts"
          aria-labelledby="atouts-title"
          className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading
              id="atouts-title"
              eyebrow={ui.why.eyebrow}
              title={ui.why.title}
            />
            <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {why.map((item) => {
                const Icon = WHY_ICONS[item.icon] ?? Check;
                return (
                  <article
                    key={item.id}
                    className="reveal glass glass-card hover-emerald p-6"
                  >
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

        {/* PROCESS */}
        <section
          id="process"
          aria-labelledby="process-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading
            id="process-title"
            eyebrow={ui.process.eyebrow}
            title={ui.process.title}
            subtitle={ui.process.subtitle}
          />
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-5">
            {/* Panneau de suivi en temps réel (démo illustrative) */}
            <div className="reveal glass glass-card glass-gold group overflow-hidden pb-6 lg:col-span-2">
              <div className="relative aspect-[16/9]">
                <img
                  src="/img/suivi-entrepot.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-3 left-4 flex items-center gap-2 text-sm font-bold text-white">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  {ui.process.track.title}
                </p>
              </div>

              <div className="px-5">
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {ui.process.track.ref}
                    </p>
                    <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                      DM-2026-0147
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-600/10 px-3 py-1.5 text-center text-xs font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    {ui.process.track.eta} · 72 h
                  </span>
                </div>

                <ol className="mt-6 space-y-0 border-l-2 border-slate-200 pl-5 dark:border-slate-700">
                  {ui.process.track.stages.map((stage, i) => {
                    const done = i < 2;
                    const current = i === 2;
                    return (
                      <li key={stage} className="relative flex items-center gap-3 py-2">
                        <span
                          className={`absolute -left-[31px] inline-flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                            done
                              ? "border-amber-500 bg-amber-500 text-white"
                              : current
                                ? "border-emerald-500 bg-emerald-500 text-white"
                                : "border-slate-300 bg-white text-slate-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-500"
                          }`}
                          aria-hidden="true"
                        >
                          {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                        </span>
                        {current && (
                          <span
                            className="absolute -left-[27px] inline-flex h-4 w-4 animate-ping rounded-full bg-emerald-400/60"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            done || current
                              ? "text-sm font-semibold text-slate-900 dark:text-white"
                              : "text-sm text-slate-500 dark:text-slate-400"
                          }
                        >
                          {stage}
                        </span>
                      </li>
                    );
                  })}
                </ol>

                <p className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  {ui.process.track.updated}
                </p>
              </div>
            </div>

            {/* Étapes — timeline verticale */}
            <ol className="lg:col-span-3">
              {steps.map((step, i) => (
                <li
                  key={step.id}
                  style={{ "--rv-delay": `${i * 80}ms` } as CSSProperties}
                  className={`reveal glass glass-card flex flex-col p-6 transition-transform duration-200 hover:-translate-y-1 sm:flex-row sm:items-start sm:gap-5 ${
                    i > 0 ? "mt-4 sm:mt-5" : ""
                  }`}
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-sm font-bold text-white shadow-lg shadow-amber-900/25">
                    {step.step}
                  </span>
                  <div className="mt-4 sm:mt-0">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* TÉMOIGNAGES */}
        <section
          id="temoignages"
          aria-labelledby="temoignages-title"
          className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading
              id="temoignages-title"
              eyebrow={ui.testimonials.eyebrow}
              title={ui.testimonials.title}
            />
            <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <figure
                  key={t.id}
                  style={{ "--rv-delay": `${(i % 3) * 90}ms` } as CSSProperties}
                  className="reveal glass glass-card flex h-full flex-col p-6"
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
                    aria-label={ui.testimonials.ratingAria}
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

        {/* FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="mx-auto max-w-3xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading
            id="faq-title"
            eyebrow={ui.faq.eyebrow}
            title={ui.faq.title}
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

        {/* BANDE CTA */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="cta-band relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {ui.cta.title}
              </h2>
              <p className="mt-3 text-amber-100/90">{ui.cta.text}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-amber-700 shadow-lg transition-colors hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-white/60"
                >
                  {ui.cta.button}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {profile.phone && (
                  <a
                    href={`https://wa.me/${profile.phone.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-pill inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {ui.cta.whatsapp}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default HomeContent;