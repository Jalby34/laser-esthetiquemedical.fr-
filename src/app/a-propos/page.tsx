import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://www.laser-esthetiquemedical.fr/a-propos/";

export const metadata: Metadata = {
  title: "À propos — Notre équipe médicale laser",
  description:
    "Découvrez notre centre médical laser à Paris : notre équipe de médecins qualifiés, notre approche et nos équipements certifiés. Experts en épilation laser et soins esthétiques médicaux.",
  alternates: { canonical: CANONICAL },
  openGraph: { url: CANONICAL },
};

// Team structured data
const teamJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "Laser Esthétique Médical",
  url: "https://www.laser-esthetiquemedical.fr",
  description:
    "Centre médical parisien spécialisé en épilation laser et soins esthétiques médicaux.",
  medicalSpecialty: ["DermatologicSurgery", "PlasticSurgery"],
  employee: [
    {
      "@type": "Physician",
      name: "Dr. [Prénom Nom]",
      jobTitle: "Médecin esthétique",
      description: "Spécialisé en épilation laser et photorajeunissement.",
    },
  ],
};

export default function AProposPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }}
      />

      <nav aria-label="Fil d'Ariane" className="bg-gray-50 px-4 py-2 text-sm text-[#555566]">
        <ol className="mx-auto flex max-w-6xl gap-1">
          <li><Link href="/" className="hover:underline">Accueil</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-[#8b1a4a]">À propos</li>
        </ol>
      </nav>

      <section
        aria-labelledby="about-heading"
        className="bg-gradient-to-br from-[#f9f0f4] to-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h1
            id="about-heading"
            className="mb-4 text-4xl font-bold text-[#1a1a2e] md:text-5xl"
          >
            Notre centre médical laser à Paris
          </h1>
          <p className="max-w-2xl text-lg text-[#555566]">
            Fondé par des médecins passionnés par l&apos;esthétique médicale, notre
            centre allie expertise clinique et technologies laser de pointe pour
            des résultats sûrs et durables.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-heading" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 id="mission-heading" className="mb-4 text-2xl font-bold text-[#1a1a2e]">
                Notre approche médicale
              </h2>
              <p className="text-[#555566]">
                Chaque patient est unique. C&apos;est pourquoi tous nos traitements
                débutent par une consultation médicale approfondie permettant
                d&apos;évaluer votre type de peau, vos attentes et votre état de santé
                général. Nous n&apos;appliquons aucun protocole standard — tout est
                conçu sur-mesure.
              </p>
              <p className="mt-4 text-[#555566]">
                Nos médecins se forment régulièrement aux dernières avancées en
                dermatologie esthétique et lasérologie médicale pour vous
                proposer les traitements les plus efficaces et les plus sûrs du
                marché.
              </p>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold text-[#1a1a2e]">
                Nos équipements certifiés
              </h2>
              <ul className="space-y-3 text-[#555566]">
                {[
                  "Laser Alexandrite 755 nm — épilation peaux claires",
                  "Laser Nd:YAG 1064 nm — épilation peaux foncées",
                  "IPL (Lumière Pulsée Intense) — photorajeunissement",
                  "Laser CO2 fractionné — cicatrices et anti-âge",
                  "Lumière bleue LED — traitement acné active",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[#8b1a4a]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="bg-[#f9f0f4] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="values-heading" className="mb-8 text-center text-2xl font-bold text-[#1a1a2e]">
            Nos engagements envers nos patients
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Sécurité avant tout", desc: "Consultation médicale obligatoire avant tout traitement. Bilan de santé et contre-indications vérifiés systématiquement." },
              { title: "Transparence tarifaire", desc: "Devis détaillé remis lors de chaque consultation. Aucuns frais cachés. Prix clairs et accessibles." },
              { title: "Suivi personnalisé", desc: "Compte-rendu après chaque séance, ajustement du protocole si nécessaire. Vous n'êtes jamais seul dans votre parcours." },
            ].map(({ title, desc }) => (
              <div key={title} className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="mb-2 font-semibold text-[#1a1a2e]">{title}</h3>
                <p className="text-sm text-[#555566]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#8b1a4a] py-14 text-center text-white">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="text-2xl font-bold">Venez nous rencontrer</h2>
          <p className="mt-2 text-white/80">
            Prenez rendez-vous pour une consultation médicale et découvrez nos
            solutions laser personnalisées.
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
