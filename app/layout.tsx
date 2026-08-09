import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { profile } from "@/data/portfolio";
import { LocaleProvider } from "@/lib/i18n";
import { WhatsappFab } from "@/components/whatsapp-fab";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.bio,
  metadataBase: new URL("https://groupe-dalmitty.com"),
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.bio,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        {/* Script anti-flash : applique le thème avant hydration pour éviter
            tout scintillement. Lit `localStorage.theme`, sinon suit la
            préférence système. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&m)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
        <LocaleProvider>
          {children}
          <WhatsappFab />
        </LocaleProvider>
      </body>
    </html>
  );
}