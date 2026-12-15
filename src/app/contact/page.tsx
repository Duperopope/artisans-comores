import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/sections/Contact";
import { artisans } from "@/lib/artisans";

export const metadata: Metadata = {
  title: "Préparer un brouillon | Artisans Comores",
  description:
    "Préparez et téléchargez un brouillon de travaux sur votre appareil. Cette maquette ne transmet aucune demande.",
};

export default function ContactPage() {
  return (
    <>
      <Contact />

      {/* Fiches de démonstration */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-inter font-semibold text-terracotta-600 uppercase tracking-wider mb-3">
              Profils fictifs
            </span>
            <h2 className="section-heading">Contacts de démonstration</h2>
            <p className="text-neutral-500 font-inter mt-3 max-w-xl mx-auto">
              Ces profils et coordonnées illustrent une maquette. Consultez les fiches pour explorer les métiers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {artisans.map((artisan) => {
              return (
                <Link prefetch={false}
                  key={artisan.slug}
                  href={`/artisans/${artisan.slug}`}
                  className="artisan-card p-5 flex flex-col gap-3 group hover:border-tropical-500"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-tropical-100 text-tropical-600 flex items-center justify-center font-outfit font-bold text-sm">
                      {artisan.prenom[0]}
                    </div>
                    <div>
                      <div className="font-outfit font-semibold text-ocean-900 text-sm">{artisan.prenom}</div>
                      <div className="text-xs text-neutral-500 font-inter">{artisan.specialty}</div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 text-tropical-600 font-inter text-sm font-semibold group-hover:gap-3 transition-all">
                    Voir la fiche fictive
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
