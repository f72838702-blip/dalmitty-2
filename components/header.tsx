"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

import { useLocale } from "@/lib/i18n";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { LiquidLogo } from "@/components/liquid-logo";

/**
 * En-tête sticky avec :
 * - navigation principale (desktop)
 * - menu hamburger révélateur (mobile)
 * - sélecteur de langue + bouton CTA + toggle de thème
 */
export function Header() {
  const { site, ui } = useLocale();
  const { profile, nav } = site;
  const [open, setOpen] = React.useState(false);

  // Ferme le menu mobile lors d'un changement de route par ancre.
  const close = () => setOpen(false);

  return (
    <header className="glass sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#apropos"
          className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <LiquidLogo size={26} />
          <span className="hidden lg:inline">{profile.name}</span>
        </a>

        {/* Navigation desktop */}
        <nav aria-label="Navigation" className="hidden md:block">
          <ul className="flex items-center gap-4 lg:gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions desktop : langue + toggle thème + CTA */}
        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href="#contact"
            className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-700"
          >
            {ui.header.cta}
          </a>
        </div>

        {/* Actions mobile : langue + toggle thème + bouton menu */}
        <div className="flex items-center gap-1 md:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-amber-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-amber-400"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? ui.header.closeMenu : ui.header.openMenu}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile révélateur */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigation"
          className="border-t border-slate-200 bg-white md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-amber-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-amber-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-1">
              <a
                href="#contact"
                onClick={close}
                className="block rounded-lg bg-amber-600 px-3 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-amber-700"
              >
                {ui.header.cta}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;