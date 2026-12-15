import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ContentProvider } from "@/components/ContentProvider";
import { AuthProvider } from "@/components/AuthProvider";

const typography = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-local",
});

export const metadata: Metadata = {
  title: "Artisans Comores | Maquette interactive",
  description: "Explorez des fiches métier et des croquis fictifs, puis préparez un brouillon local. Aucune demande transmise.",
  openGraph: {title: "Artisans Comores | Maquette interactive", description: "Démonstration d’un annuaire de métiers du bâtiment avec recherche et brouillon local.", type: "website", locale: "fr_FR"},
  twitter: {card: "summary", title: "Artisans Comores | Maquette interactive", description: "Fiches métier, exemples illustrés et préparation locale d’un brouillon."},
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${typography.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Passer au contenu principal
        </a>
        <AuthProvider>
          <ContentProvider>
            <div className="bg-sand-100 text-ocean-900 px-4 py-2 text-center text-sm">Maquette de démonstration · Profils et travaux fictifs · Aucune demande transmise</div>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
          </ContentProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
