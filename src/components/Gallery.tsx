"use client";
import { useState } from "react";
import Link from "next/link";

type Projet = {
  id: number;
  titre: string;
  categorie: "plomberie" | "electricite" | "gros-oeuvre" | "finition";
  lieu: string;
  description: string;
};

const projets: Projet[] = [
  { id: 1, titre: "Salle de bain complète", categorie: "plomberie", lieu: "Moroni", description: "Installation complète : douche italienne, lavabo suspendu, WC et robinetterie chromée." },
  { id: 2, titre: "Réseau eau courante", categorie: "plomberie", lieu: "Mitsamiouli", description: "Mise en place du réseau d'alimentation en eau pour une villa de 250 m²." },
  { id: 3, titre: "Tableau électrique neuf", categorie: "electricite", lieu: "Moroni", description: "Remplacement du tableau vétuste par un tableau 24 modules avec différentiels." },
  { id: 4, titre: "Panneaux solaires", categorie: "electricite", lieu: "Domoni", description: "Installation de 8 panneaux photovoltaïques + batteries pour autonomie complète." },
  { id: 5, titre: "Fondations villa R+2", categorie: "gros-oeuvre", lieu: "Fomboni", description: "Étude de sol et coulage des semelles filantes pour une construction de 180 m²." },
  { id: 6, titre: "Extension maison familiale", categorie: "gros-oeuvre", lieu: "Moroni", description: "Ajout d'une chambre de 30 m² avec dalle, murs porteurs et toiture." },
  { id: 7, titre: "Carrelage salon et terrasse", categorie: "finition", lieu: "Mitsamiouli", description: "Pose de 90 m² de carrelage 60×60 grès cérame, joints époxy." },
  { id: 8, titre: "Peinture intérieure villa", categorie: "finition", lieu: "Moroni", description: "Enduit lissé et peinture velours pour 6 pièces, couleurs sable et blanc cassé." },
  { id: 9, titre: "Chauffe-eau solaire", categorie: "plomberie", lieu: "Ouani", description: "Installation d'un chauffe-eau solaire 300 L avec appoint électrique." },
  { id: 10, titre: "Câblage maison neuve", categorie: "electricite", lieu: "Moroni", description: "Câblage complet d'une maison de 200 m², 40 points lumineux, 30 prises." },
  { id: 11, titre: "Toiture béton armé", categorie: "gros-oeuvre", lieu: "Bangoi-Kouni", description: "Coulage d'une dalle de toiture terrasse 120 m² avec étanchéité." },
  { id: 12, titre: "Faux plafond et spots", categorie: "finition", lieu: "Moroni", description: "Installation de faux plafond PVC et 24 spots encastrés dans salon et chambres." },
];

const categories = [
  { id: "all", label: "Tous les projets" },
  { id: "plomberie", label: "Plomberie" },
  { id: "electricite", label: "Électricité" },
  { id: "gros-oeuvre", label: "Gros œuvre" },
  { id: "finition", label: "Finition" },
];

const catColors: Record<string, string> = {
  plomberie: "bg-ocean-100 text-ocean-700",
  electricite: "bg-tropical-100 text-tropical-700",
  "gros-oeuvre": "bg-terracotta-100 text-terracotta-700",
  finition: "bg-sand-200 text-ocean-700",
};

const catLabels: Record<string, string> = {
  plomberie: "Plomberie",
  electricite: "Électricité",
  "gros-oeuvre": "Gros œuvre",
  finition: "Finition",
};

function ProjectDrawing({ project }: { project: Projet }) {
  const tones = { plomberie: ["#e6f0f3", "#1a5c94"], electricite: ["#e8efe8", "#2a7a4b"], "gros-oeuvre": ["#f3e7dd", "#a64a20"], finition: ["#f1ecdf", "#806447"] };
  const [paper, ink] = tones[project.categorie];
  const drawings: Record<number, React.ReactNode> = {
    1: <><path d="M75 170V65h85v105M75 92h85M118 65v105M160 170h94M191 127h63v13h-63zM204 140v30M242 140v30M224 127v-14h12" /><path d="M89 83h15m-7 0v12m-5 5v5m10-5v5" /><rect x="198" y="69" width="48" height="41" rx="8" /></>,
    2: <><path d="M64 166h194M85 166V99h55V64h75v102M85 130h130M140 99v67M215 96h43" /><circle cx="85" cy="99" r="7" /><circle cx="140" cy="64" r="7" /><circle cx="215" cy="130" r="7" /><path d="m244 89 14 7-14 7M109 145v16m-6-6 6 6 6-6" /></>,
    3: <><rect x="93" y="48" width="136" height="137" rx="5" /><path d="M107 67h108M107 105h108M107 144h108" />{[117,143,169,195].map(x=><g key={x}><rect x={x} y="78" width="13" height="20" rx="2"/><rect x={x} y="116" width="13" height="20" rx="2"/><path d={`M${x+6} 154v16`} /></g>)}</>,
    4: <><path d="m59 162 33-80h150l-33 80zM75 123h151M105 162l33-80M157 162l33-80M78 171h147M92 162v9M194 162v9" /><circle cx="254" cy="58" r="16" /><path d="M254 31v-9m0 72v-9m-27-27h-9m72 0h-9m-46-19-7-7m45 45 7 7" /></>,
    5: <><path d="m57 150 102-63 106 48-104 65zM57 150v-20l102-63 106 48v20M159 67v20M161 180v20M57 130l104 50 104-65M109 100l104 49M111 156l103-64" /><path d="M97 137v-55m62 24V52m62 80V78" strokeDasharray="4 5" /></>,
    6: <><path d="M63 171V91l68-40 66 40v80zM63 91l68 34 66-34M131 125v46M197 117l64-25v79h-64M197 117l-26-20M261 92l-64-30M81 112v34l27 14v-34zM147 133v38M161 126v45M213 130h27v26h-27z" /></>,
    7: <><path d="m54 147 106-77 108 77-108 54zM80 128l108 59M107 108l108 65M133 89l108 71M81 161l105-73M109 175l103-69M135 188l104-64" /><path d="m66 179 94 48 94-48" strokeDasharray="3 5" /></>,
    8: <><path d="M70 174V59h144v115M70 59l-20 18v97M90 174v-66h45v66M151 89h43v42h-43z" /><path d="M243 96v28h-22v49M227 72h32v24h-32zM221 148v25" strokeWidth="5" /><path d="M78 67h64v30H78z" fill={ink} opacity=".13" stroke="none" /></>,
    9: <><path d="m63 165 25-64h128l-25 64zM74 134h129M108 165l25-64M150 165l25-64" /><rect x="116" y="55" width="120" height="32" rx="16" /><path d="M128 87v14M213 87v14M236 71h18v107h-37" /><circle cx="215" cy="178" r="5" /></>,
    10: <><path d="M70 54h181v127H70zM70 119h95V54M165 119h86M165 119v62" /><path d="M85 166V70h151v96M85 105h65M185 70v95" strokeDasharray="5 5" />{[[85,166],[150,105],[185,165],[236,166]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="7"/><path d={`M${x-3} ${y-3}l6 6m0-6-6 6`}/></g>)}</>,
    11: <><path d="m57 114 103-58 105 53-104 61zM57 114v15l104 56 104-61v-15M79 141v44m30-28v28m105-32v32m27-48v48" /><path d="m83 99 104 56m-78-70 105 55m-79-70 105 55M83 129l103-60m-78 74 105-60m-79 74 106-61" /></>,
    12: <><path d="m58 77 103-28 103 28v95l-103 29-103-29zM58 77l103 30 103-30M161 107v94" /><path d="m88 69 103 30m-72-38 103 29M88 86l103-29m-72 38 103-29" />{[[109,76],[160,63],[163,91],[213,77]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="7" ry="3" fill={ink}/>)}<path d="M81 134h51v37H81zM192 131h45v39h-45z" /></>,
  };
  return <svg viewBox="0 0 320 240" className="block w-full" aria-hidden="true" focusable="false">
    <rect width="320" height="240" fill={paper}/>
    <g stroke={ink} opacity=".08" strokeWidth="1">{Array.from({length:15},(_,i)=><path key={i} d={`M${20+i*20} 0v240M0 ${i*20}h320`}/>)}</g>
    <path d="M18 45V18h27M275 18h27v27M302 195v27h-27M45 222H18v-27" fill="none" stroke={ink} opacity=".35"/>
    <g fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">{drawings[project.id]}</g>
    <path d="M55 209h210m-210-4v8m210-8v8" stroke={ink} opacity=".4"/>
    <text x="24" y="33" fill={ink} fontFamily="monospace" fontSize="9" letterSpacing="2">ÉTUDE {String(project.id).padStart(2,"0")}</text>
    <text x="291" y="232" textAnchor="end" fill={ink} fontFamily="monospace" fontSize="7" letterSpacing="1">CROQUIS D’INTENTION</text>
  </svg>;
}

export default function Gallery() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const visible = projets.filter(p => (category === "all" || p.categorie === category) && normalize(p.titre + " " + p.description + " " + p.lieu).includes(normalize(query.trim())));

  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-ocean-950 text-white">
        <div className="container-custom max-w-2xl">
          <span className="inline-block text-sm font-inter font-semibold text-terracotta-400 uppercase tracking-wider mb-3">
            Exemples de travaux
          </span>
          <h1 className="font-outfit font-bold text-white mb-4">
            Explorez les exemples de la maquette
          </h1>
          <p className="text-white/70 font-inter leading-relaxed">
            Ces scénarios fictifs illustrent les métiers et les besoins possibles. Ils ne représentent pas des chantiers réalisés.
          </p>
        </div>
      </section>

      {/* Category nav (static — filtrage côté client possible en v2) */}
      <nav aria-label="Filtrer par catégorie" className="bg-white border-b border-sand-200 sticky top-16 z-40">
        <div className="container-custom py-3">
          <ul className="flex gap-2 flex-wrap" role="list">
            {categories.map((cat) => (
              <li key={cat.id}>
                <button type="button" aria-pressed={category === cat.id} onClick={() => setCategory(cat.id)} className={`inline-block px-4 py-2 rounded-full text-sm font-inter font-medium ${category === cat.id ? "bg-ocean-900 text-white" : "bg-sand-100 text-neutral-700"}`}>
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Masonry grid */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <label htmlFor="project-search" className="form-label">Rechercher un exemple ou un lieu</label>
          <input id="project-search" type="search" value={query} onChange={event => setQuery(event.target.value)} className="form-field mb-4" placeholder="Salle de bain, Moroni…" />
          <p role="status" className="mb-6 text-neutral-600">{visible.length} exemple{visible.length > 1 ? "s" : ""}</p>
          {visible.length === 0 && <div className="mb-8"><p>Aucun exemple ne correspond à ces critères.</p><button className="btn-ghost" onClick={() => {setQuery(""); setCategory("all");}}>Réinitialiser la recherche</button></div>}
          <div className="masonry-grid">
            {visible.map((projet) => (
              <article key={projet.id} className="masonry-item artisan-card overflow-hidden">
                <ProjectDrawing project={projet} />
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-inter font-semibold px-2.5 py-1 rounded-full ${catColors[projet.categorie]}`}>
                      {catLabels[projet.categorie]}
                    </span>
                    <span className="text-xs text-neutral-400 font-inter">{projet.lieu}</span>
                  </div>
                  <h2 className="font-outfit font-semibold text-ocean-900 text-base mb-1">{projet.titre}</h2>
                  <p className="text-sm text-neutral-500 font-inter leading-relaxed">{projet.description}</p>
                  <Link prefetch={false} className="btn-ghost mt-3" href={`/artisans/${({plomberie: "plombier", electricite: "electricien", "gros-oeuvre": "gros-oeuvre", finition: "finition"})[projet.categorie]}`}>Voir la fiche métier</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center max-w-xl mx-auto">
          <h2 className="font-outfit font-bold text-ocean-900 text-2xl mb-4">
            Préparez votre projet
          </h2>
          <p className="text-neutral-500 font-inter mb-8 leading-relaxed">
            Décrivez vos travaux et téléchargez un brouillon local. Aucune demande ne sera transmise.
          </p>
          <Link prefetch={false} href="/contact" className="btn-primary">
            Préparer un brouillon
          </Link>
        </div>
      </section>
    </>
  );
}
