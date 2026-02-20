// Épilation laser — dedicated landing page with full SEO treatment.
// A separate page per service allows targeting specific long-tail keywords.

import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://www.laser-esthetiquemedical.fr/services/epilation-laser/";

export const metadata: Metadata = {
  title: "Épilation Laser Définitive Paris — Prix & Résultats",
  description:
    "Épilation laser définitive à Paris par des médecins qualifiés. Efficace sur toutes les zones (aisselles, jambes, bikini, visage). Consultation médicale gratuite incluse. Résultats durables.",
  keywords: [
    "épilation laser Paris",
    "épilation laser définitive",
    "épilation laser prix",
    "épilation laser aisselles",
    "épilation laser jambes",
    "épilation laser visage",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: { url: CANONICAL },
};

// Service-specific JSON-LD
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  name: "Épilation laser définitive",
  description:
    "Traitement médical par laser visant à réduire définitivement la pilosité indésirable sur le visage et le corps.",
  procedureType: "https://schema.org/TherapeuticProcedure",
  bodyLocation: ["Aisselles", "Jambes", "Bikini", "Visage", "Dos", "Torse"],
  howPerformed:
    "Le laser émet une lumière qui est absorbée par la mélanine du poil, détruisant le follicule pileux sans endommager la peau environnante.",
  preparation:
    "Éviter l'exposition solaire 4 semaines avant le traitement. Raser la zone 24h à 48h avant la séance.",
  followup:
    "Éviter le soleil pendant 4 semaines après chaque séance. Appliquer un écran solaire SPF50+ sur les zones traitées.",
  provider: {
    "@type": "MedicalClinic",
    name: "Laser Esthétique Médical",
    url: "https://www.laser-esthetiquemedical.fr",
  },
};

const zones = [
  { name: "Aisselles", sessions: "4–6", interval: "4–6 semaines" },
  { name: "Maillot intégral", sessions: "6–8", interval: "6–8 semaines" },
  { name: "Jambes complètes", sessions: "6–8", interval: "6–8 semaines" },
  { name: "Visage (lèvre supérieure)", sessions: "6–10", interval: "4–6 semaines" },
  { name: "Dos (homme)", sessions: "6–8", interval: "6–8 semaines" },
  { name: "Torse (homme)", sessions: "6–8", interval: "6–8 semaines" },
];

const steps = [
  { step: "1", title: "Consultation médicale", desc: "Bilan cutané complet par un médecin. Phototype, analyse du poil et définition du protocole laser." },
  { step: "2", title: "Préparation", desc: "Rasage de la zone 24–48h avant. Eviter toute exposition solaire 4 semaines avant." },
  { step: "3", title: "Séance laser", desc: "Application du laser par impulsions sur la zone. Système de refroidissement intégré pour votre confort. Durée : 15–45 min selon la zone." },
  { step: "4", title: "Suivi", desc: "Application de crème apaisante. Bilan à chaque séance pour ajuster les paramètres laser." },
];

export default function EpilationLaserPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Breadcrumb — navigational context for Google */}
      <nav aria-label="Fil d'Ariane" className="bg-gray-50 px-4 py-2 text-sm text-[#555566]">
        <ol className="mx-auto flex max-w-6xl gap-1">
          <li><Link href="/" className="hover:underline">Accueil</Link></li>
          <li aria-hidden>›</li>
          <li><Link href="/services/" className="hover:underline">Soins</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-[#8b1a4a]">Épilation laser</li>
        </ol>
      </nav>

      {/* Hero */}
      <section
        aria-labelledby="el-heading"
        className="bg-gradient-to-br from-[#f9f0f4] to-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h1
            id="el-heading"
            className="mb-4 max-w-2xl text-4xl font-bold text-[#1a1a2e] md:text-5xl"
          >
            Épilation Laser Définitive à Paris
          </h1>
          <p className="max-w-2xl text-lg text-[#555566]">
            La solution médicale la plus efficace pour éliminer définitivement
            les poils indésirables. Traitement réalisé par des médecins qualifiés
            avec des équipements laser de dernière génération.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/contact/"
              className="rounded-full bg-[#8b1a4a] px-6 py-3 font-semibold text-white hover:opacity-90"
            >
              Consultation gratuite
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="how-heading" className="mb-8 text-2xl font-bold text-[#1a1a2e]">
            Comment fonctionne l&apos;épilation laser ?
          </h2>
          <p className="mb-8 max-w-2xl text-[#555566]">
            Le laser émet une lumière ciblée absorbée par la mélanine du poil.
            La chaleur générée détruit le follicule pileux sans affecter la peau
            environnante. Plusieurs séances sont nécessaires car le laser agit
            uniquement sur les poils en phase de croissance active.
          </p>
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ step, title, desc }) => (
              <li key={step} className="rounded-xl bg-[#f9f0f4] p-6">
                <span className="mb-2 block text-3xl font-bold text-[#8b1a4a]">
                  {step}
                </span>
                <h3 className="mb-1 font-semibold text-[#1a1a2e]">{title}</h3>
                <p className="text-sm text-[#555566]">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Zones & sessions table */}
      <section aria-labelledby="zones-heading" className="bg-[#f9f0f4] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="zones-heading" className="mb-6 text-2xl font-bold text-[#1a1a2e]">
            Zones traitées &amp; nombre de séances
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-[#8b1a4a] text-white">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Zone</th>
                  <th className="px-6 py-3 text-left font-semibold">Séances recommandées</th>
                  <th className="px-6 py-3 text-left font-semibold">Intervalle</th>
                </tr>
              </thead>
              <tbody>
                {zones.map(({ name, sessions, interval }, i) => (
                  <tr
                    key={name}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-6 py-3 font-medium text-[#1a1a2e]">{name}</td>
                    <td className="px-6 py-3 text-[#555566]">{sessions}</td>
                    <td className="px-6 py-3 text-[#555566]">{interval}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[#555566]">
            * Le nombre de séances varie selon le phototype, la couleur du poil et la
            zone traitée. Un bilan médical personnalisé est réalisé lors de la
            première consultation.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#8b1a4a] py-14 text-center text-white">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="text-2xl font-bold">
            Prêt(e) pour votre épilation laser définitive ?
          </h2>
          <p className="mt-2 text-white/80">
            Consultation médicale préalable gratuite — diagnostic cutané et
            protocole personnalisé inclus.
          </p>
          <Link
            href="/contact/"
            className="mt-6 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#8b1a4a] hover:opacity-90"
          >
            Réserver ma consultation
          </Link>
        </div>
      </section>
    </>
  );
}
