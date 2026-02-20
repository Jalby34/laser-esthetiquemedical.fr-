import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://www.laser-esthetiquemedical.fr/services/photorejuvenation/";

export const metadata: Metadata = {
  title: "Photorajeunissement IPL Paris — Taches & Rougeurs",
  description:
    "Traitement photorajeunissement par lumière pulsée (IPL) à Paris. Efface les taches brunes, rougeurs et ridules. Médecins qualifiés. Résultats visibles dès la 1ère séance.",
  alternates: { canonical: CANONICAL },
  openGraph: { url: CANONICAL },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  name: "Photorajeunissement IPL",
  description:
    "Traitement par lumière pulsée intense (IPL) visant à unifier le teint, réduire les taches pigmentaires, les rougeurs et les ridules superficielles.",
  procedureType: "https://schema.org/TherapeuticProcedure",
  bodyLocation: ["Visage", "Décolleté", "Cou", "Mains"],
  provider: {
    "@type": "MedicalClinic",
    name: "Laser Esthétique Médical",
    url: "https://www.laser-esthetiquemedical.fr",
  },
};

const indications = [
  { name: "Taches brunes (lentigos)", desc: "Taches dues au soleil sur le visage, les mains et le décolleté." },
  { name: "Couperose & Rougeurs", desc: "Vasodilatation permanente, rougeurs diffuses, télangiectasies." },
  { name: "Ridules superficielles", desc: "Rides fines de surface, peau fatiguée et sans éclat." },
  { name: "Teint terne et irrégulier", desc: "Peau manquant d'éclat, hétérogénéité de teint." },
];

export default function PhotorejuvenationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <nav aria-label="Fil d'Ariane" className="bg-gray-50 px-4 py-2 text-sm text-[#555566]">
        <ol className="mx-auto flex max-w-6xl gap-1">
          <li><Link href="/" className="hover:underline">Accueil</Link></li>
          <li aria-hidden>›</li>
          <li><Link href="/services/" className="hover:underline">Soins</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-[#8b1a4a]">Photorajeunissement</li>
        </ol>
      </nav>

      <section
        aria-labelledby="pr-heading"
        className="bg-gradient-to-br from-[#f9f0f4] to-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h1
            id="pr-heading"
            className="mb-4 max-w-2xl text-4xl font-bold text-[#1a1a2e] md:text-5xl"
          >
            Photorajeunissement IPL à Paris
          </h1>
          <p className="max-w-2xl text-lg text-[#555566]">
            La lumière pulsée intense (IPL) cible les imperfections cutanées
            sans abîmer la surface de la peau. Résultats visibles dès la
            première séance pour un teint unifié et lumineux.
          </p>
          <Link
            href="/contact/"
            className="mt-6 inline-block rounded-full bg-[#8b1a4a] px-6 py-3 font-semibold text-white hover:opacity-90"
          >
            Consultation gratuite
          </Link>
        </div>
      </section>

      <section aria-labelledby="indications-heading" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="indications-heading" className="mb-8 text-2xl font-bold text-[#1a1a2e]">
            Quelles imperfections traite le photorajeunissement ?
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {indications.map(({ name, desc }) => (
              <div key={name} className="rounded-xl border border-gray-100 bg-[#f9f0f4] p-6">
                <h3 className="mb-1 font-semibold text-[#1a1a2e]">{name}</h3>
                <p className="text-sm text-[#555566]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#8b1a4a] py-14 text-center text-white">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="text-2xl font-bold">
            Retrouvez un teint éclatant et unifié
          </h2>
          <p className="mt-2 text-white/80">
            Réservez votre bilan photorajeunissement avec nos médecins.
          </p>
          <Link
            href="/contact/"
            className="mt-6 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#8b1a4a] hover:opacity-90"
          >
            Prendre rendez-vous
          </Link>
        </div>
      </section>
    </>
  );
}
