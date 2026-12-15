import Link from "next/link";
import { artisans } from "@/lib/artisans";
export const metadata = { title: "À propos de la maquette | Artisans Comores", description: "Une démonstration de parcours pour explorer les métiers du bâtiment et préparer un brouillon local." };
const steps = [
  ["01", "Explorer les métiers", "Consultez quatre fiches fictives pour découvrir la présentation des prestations et des spécialités."],
  ["02", "Préciser votre idée", "Parcourez les croquis et filtrez les exemples de travaux par métier ou par lieu."],
  ["03", "Garder un brouillon", "Rédigez votre demande et téléchargez un fichier texte sur votre appareil."],
];
export default function AboutPage() { return <>
  <section className="section-padding bg-ocean-950 text-white"><div className="container-custom max-w-2xl">
    <p className="text-terracotta-400 uppercase text-sm mb-3">Le projet</p>
    <h1 className="font-bold mb-6">Du métier à l’idée de travaux</h1>
    <p className="text-white/75 leading-relaxed">Artisans Comores est une maquette d’annuaire pour explorer un parcours de préparation de travaux. Les profils, lieux de chantier et descriptions sont des exemples fictifs.</p>
  </div></section>
  <section className="section-padding bg-sand-50"><div className="container-custom">
    <h2 className="section-heading mb-8">Trois étapes à essayer</h2>
    <div className="grid md:grid-cols-3 gap-6">{steps.map(([number,title,description])=><article key={number} className="artisan-card p-6"><p className="text-ocean-600 text-sm mb-4">{number}</p><h3 className="text-xl font-bold mb-3">{title}</h3><p className="text-neutral-600">{description}</p></article>)}</div>
  </div></section>
  <section className="section-padding bg-white"><div className="container-custom">
    <h2 className="section-heading mb-8">Les métiers de la démonstration</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{artisans.map(a=><Link prefetch={false} className="artisan-card p-6" key={a.slug} href={`/artisans/${a.slug}`}><h3 className="font-bold text-lg">{a.specialty}</h3><p className="text-neutral-600 mt-2">Consulter la fiche fictive</p></Link>)}</div>
  </div></section>
  <section className="section-padding bg-ocean-950 text-white"><div className="container-custom max-w-2xl">
    <h2 className="text-3xl font-bold mb-4">Un espace pour préparer vos idées</h2><p className="text-white/75 mb-6">Aucun devis, réservation ou message n’est envoyé. Le brouillon reste local et son téléchargement vous permet de le conserver.</p>
    <Link prefetch={false} href="/contact" className="btn-primary">Préparer un brouillon</Link>
  </div></section>
</>; }
