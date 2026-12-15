"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ChangeEvent } from "react";
import Animated from "@/components/ui/Animated";
const subscribe = () => () => {};

const FEATURE_ICONS = [
  <svg key="chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>,
  <svg key="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
    <polyline points="20 6 9 17 4 12" />
  </svg>,
  <svg key="shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>,
];

const specialties = [
  { value: "", label: "Sélectionnez un service" },
  { value: "plomberie", label: "Plomberie" },
  { value: "electricite", label: "Électricité" },
  { value: "gros-oeuvre", label: "Gros œuvre" },
  { value: "finition", label: "Finition" },
  { value: "multiple", label: "Plusieurs services" },
];

const empty = { name: "", phone: "", email: "", specialty: "", message: "" };
const example = { name: "Maison exemple", phone: "", email: "exemple@example.invalid", specialty: "", message: "Exemple fictif : rénovation d’une pièce de la maison. Prévoir une visite pour préciser les travaux." };

export default function Contact() {
  const [personal, setPersonal] = useState(empty);
  const [sample, setSample] = useState(example);
  const [personalDraft, setPersonalDraft] = useState("");
  const [sampleDraft, setSampleDraft] = useState("");
  const [guided, setGuided] = useState(false);
  const entry = useRef<HTMLButtonElement>(null);
  const guideHeading = useRef<HTMLHeadingElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const values = guided ? sample : personal;
  const draft = guided ? sampleDraft : personalDraft;
  const setDraft = guided ? setSampleDraft : setPersonalDraft;
  const start = () => {
    setSample({ ...example }); setSampleDraft(""); setGuided(true);
    window.history.replaceState(null, "", "#demo");
    requestAnimationFrame(() => { guideHeading.current?.focus(); guideHeading.current?.closest(".guided-card")?.scrollIntoView({ block: "start", behavior: "instant" }); });
  };
  const stop = () => {
    setGuided(false);
    if (location.hash === "#demo") window.history.replaceState(null, "", location.pathname + location.search + "#contact");
    requestAnimationFrame(() => entry.current?.focus());
  };
  useEffect(() => {
    const check = () => { if (location.hash === "#demo") start(); };
    const frame = requestAnimationFrame(check);
    window.addEventListener("hashchange", check);
    window.addEventListener("artisans-demo", start);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", check); window.removeEventListener("artisans-demo", start); };
  }, []);
  function update(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    (guided ? setSample : setPersonal)(current => ({ ...current, [name]: value }));
    setDraft("");
  }
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const c = {sectionLabel: "Maquette interactive", heading: "Préparez votre demande", subheading: "Rédigez un brouillon de travaux et téléchargez-le sur votre appareil. Cette démonstration ne transmet aucune demande.", features: ["Récapitulatif local", "Brouillon téléchargeable", "Aucune transmission du formulaire"]};

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const values = new FormData(e.currentTarget);
    const service = specialties.find(item => item.value === values.get("specialty"))?.label;
    setDraft(["BROUILLON DE DEMANDE — NON TRANSMIS", "", ...[["Nom", values.get("name")], ["Téléphone", values.get("phone")], ["Email", values.get("email")], ["Travaux", service], ["Description", values.get("message")]].map(([label, value]) => label + " — " + String(value || "").trim())].join("\n"));
    if (guided) requestAnimationFrame(() => { resultHeading.current?.focus(); resultHeading.current?.scrollIntoView({ block: "center", behavior: "instant" }); });
  }

  function downloadDraft() {
    const url = URL.createObjectURL(new Blob([draft], {type: "text/plain;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "brouillon-travaux.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section onKeyDown={event => { if (guided && event.key === "Escape") { event.preventDefault(); stop(); } }} id="contact" className="scroll-mt-16 section-padding bg-ocean-950">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <Animated direction="left" className="text-white">
            <span className="inline-block text-sm font-inter font-semibold text-terracotta-400 uppercase tracking-wider mb-3">
              {c.sectionLabel}
            </span>
            <h2 className="font-outfit font-bold text-white mb-6" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)" }}>
              {c.heading}
            </h2>
            <p className="text-white/65 font-inter leading-relaxed mb-10">
              {c.subheading}
            </p>

            <button hidden={!ready || guided} ref={entry} type="button" className="guided-entry" onClick={start}>Essai guidé <span aria-hidden="true">↗</span></button>
            <ul className="space-y-5" role="list">
              {c.features.map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-white/70 font-inter text-sm">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-terracotta-400">
                    {FEATURE_ICONS[i % FEATURE_ICONS.length]}
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </Animated>

          <Animated direction="right" delay={0.1} className="bg-white rounded-3xl p-8 shadow-glass">
            {guided && <div className="guided-card">
              <div className="guided-topline"><span>ESSAI GUIDÉ · {draft ? "2 / 2" : "1 / 2"}</span><button type="button" onClick={stop}>Quitter l’essai</button></div>
              <h3 ref={guideHeading} tabIndex={-1}>{draft ? "Votre choix devient un brouillon." : "Un projet prêt à essayer."}</h3>
              <p>{draft ? "Le résultat reprend le service choisi. Vous pouvez le télécharger ou recommencer." : "Choisissez un type de travaux, puis cliquez sur « Préparer mon brouillon ». L’exemple est déjà rempli."}</p>
              <p className="guided-note">Données fictives, aucun envoi. Votre saisie personnelle est conservée pendant l’essai.</p>
              {draft && <button type="button" className="guided-replay" onClick={start}>Rejouer l’essai</button>}
            </div>}
            {draft && (
              <div className="text-center py-8" role="status" aria-live="polite">
                <h3 ref={resultHeading} tabIndex={-1} className="font-outfit font-bold text-ocean-900 text-xl mb-2">
                  Votre brouillon est prêt
                </h3>
                <p className="text-neutral-500 font-inter text-sm">
                  Ce récapitulatif reste sur votre appareil. Aucune demande n’a été transmise.
                </p>
                <pre className="text-left whitespace-pre-wrap break-words my-4 text-sm">{draft}</pre>
                <button type="button" onClick={downloadDraft} className="btn-primary">Télécharger le brouillon (.txt)</button>
                <button type="button"
                  onClick={() => setDraft("")}
                  className="btn-ghost mt-6 text-sm"
                >
                  Revenir au formulaire
                </button>
              </div>
            )}
              <noscript>Activez JavaScript pour préparer un brouillon local. Aucun champ de saisie n’est disponible sans JavaScript.</noscript>
              <form hidden={!ready} onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-outfit font-bold text-ocean-900 text-xl mb-6">
                  Brouillon de travaux
                </h3>

                <p className="text-sm text-neutral-600">Démonstration du formulaire. Aucune demande ne sera transmise.</p>
                {guided && <p className="text-sm text-ocean-900">Exemple : Maison exemple · rénovation d’une pièce. Choisissez simplement le service.</p>}
                <div hidden={guided} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="form-label">
                      Nom complet <span aria-hidden="true" className="text-terracotta-600">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={values.name}
                      onChange={update}
                      type="text"
                      required
                      autoComplete="name"
                      className="form-field"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="form-label">
                      Téléphone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      value={values.phone}
                      onChange={update}
                      type="tel"
                      autoComplete="tel"
                      className="form-field"
                      placeholder="+33 6 ..."
                    />
                  </div>
                </div>

                <div hidden={guided}>
                  <label htmlFor="email" className="form-label">
                    Email <span aria-hidden="true" className="text-terracotta-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                      value={values.email}
                      onChange={update}
                    type="email"
                    required
                    autoComplete="email"
                    className="form-field"
                    placeholder="vous@exemple.fr"
                  />
                </div>

                <div>
                  <label htmlFor="specialty" className="form-label">
                    Type de travaux <span aria-hidden="true" className="text-terracotta-600">*</span>
                  </label>
                  <select
                    id="specialty"
                    name="specialty"
                      value={values.specialty}
                      onChange={update}
                    required
                    className="form-field bg-white"
                  >
                    {specialties.map((opt) => (
                      <option key={opt.value} value={opt.value} disabled={opt.value === ""}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div hidden={guided}>
                  <label htmlFor="message" className="form-label">
                    Description du projet <span aria-hidden="true" className="text-terracotta-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                      value={values.message}
                      onChange={update}
                    required
                    rows={4}
                    className="form-field resize-none"
                    placeholder="Décrivez vos travaux, la surface concernée, vos contraintes..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">Préparer mon brouillon</button>

                <p className="text-xs text-neutral-400 font-inter text-center leading-relaxed">
                  La saisie reste dans cette page et disparaît à sa fermeture. Seul le fichier que vous téléchargez est conservé sur votre appareil.
                </p>
              </form>
          </Animated>
        </div>
      </div>
    </section>
  );
}
