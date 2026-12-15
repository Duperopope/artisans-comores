import Link from "next/link";
const points = [
  ["Quatre métiers", "Plomberie, électricité, gros œuvre et finition, présentés avec des fiches fictives."],
  ["Des exemples illustrés", "Douze croquis pour parcourir les usages et préciser une idée de travaux."],
  ["Une recherche simple", "Filtrez les exemples par métier, lieu ou mot-clé."],
  ["Un brouillon local", "Gardez une description de votre projet dans un fichier texte, sans transmission."],
];
export default function About() {return <section id="a-propos" className="section-padding bg-white"><div className="container-custom grid lg:grid-cols-2 gap-12 items-center"><div><p className="text-terracotta-600 text-sm uppercase mb-4">À propos de la maquette</p><h2 className="section-heading mb-5">Explorer, préciser, préparer</h2><p className="text-neutral-600 leading-relaxed">Cette démonstration présente un parcours d’annuaire de métiers du bâtiment. Les profils et travaux sont fictifs. Vous pouvez essayer les filtres, consulter les fiches et rédiger un brouillon sur votre appareil.</p><Link prefetch={false} className="btn-primary mt-6" href="/galerie">Explorer les exemples</Link></div><div className="grid sm:grid-cols-2 gap-5">{points.map(([title,text])=><article key={title} className="p-6 rounded-2xl bg-sand-50 border border-sand-200"><h3 className="font-bold mb-3">{title}</h3><p className="text-neutral-600 text-sm leading-relaxed">{text}</p></article>)}</div></div></section>;}
