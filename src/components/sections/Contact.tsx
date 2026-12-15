"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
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

export default function Contact() {
  const [draft, setDraft] = useState("");
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const c = {sectionLabel: "Maquette interactive", heading: "Préparez votre demande", subheading: "Rédigez un brouillon de travaux et téléchargez-le sur votre appareil. Cette démonstration ne transmet aucune demande.", features: ["Récapitulatif local", "Brouillon téléchargeable", "Aucune transmission du formulaire"]};

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const values = new FormData(e.currentTarget);
    const service = specialties.find(item => item.value === values.get("specialty"))?.label;
    setDraft(["BROUILLON DE DEMANDE — NON TRANSMIS", "", ...[["Nom", values.get("name")], ["Téléphone", values.get("phone")], ["Email", values.get("email")], ["Travaux", service], ["Description", values.get("message")]].map(([label, value]) => label + " — " + String(value || "").trim())].join("\n"));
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
    <section id="contact" className="scroll-mt-16 section-padding bg-ocean-950">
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
            {draft && (
              <div className="text-center py-8" role="status" aria-live="polite">
                <h3 className="font-outfit font-bold text-ocean-900 text-xl mb-2">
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
              <form hidden={!ready} onChange={() => setDraft("")} onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-outfit font-bold text-ocean-900 text-xl mb-6">
                  Brouillon de travaux
                </h3>

                <p className="text-sm text-neutral-600">Démonstration du formulaire. Aucune demande ne sera transmise.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="form-label">
                      Nom complet <span aria-hidden="true" className="text-terracotta-600">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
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
                      type="tel"
                      autoComplete="tel"
                      className="form-field"
                      placeholder="+33 6 ..."
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="form-label">
                    Email <span aria-hidden="true" className="text-terracotta-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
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
                    required
                    className="form-field bg-white"
                    defaultValue=""
                  >
                    {specialties.map((opt) => (
                      <option key={opt.value} value={opt.value} disabled={opt.value === ""}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="form-label">
                    Description du projet <span aria-hidden="true" className="text-terracotta-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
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
