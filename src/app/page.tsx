// Homepage — the most important SEO page.
// Rules applied:
//   - One <h1> per page, keyword-rich, above the fold
//   - Sections use <section> with aria-labelledby for accessibility / crawlability
//   - Internal links use descriptive anchor text
//   - FAQ section with FAQPage JSON-LD boosts rich snippets
//   - All images have descriptive alt text

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Épilation Laser & Soins Esthétiques Médicaux à Paris",
  description:
    "Centre médical expert en épilation laser, photorajeunissement et soins esthétiques à Paris. Médecins diplômés, équipements de dernière génération. Prenez rendez-vous en ligne.",
  alternates: {
    canonical: "https://www.laser-esthetiquemedical.fr/",
  },
  openGraph: {
    url: "https://www.laser-esthetiquemedical.fr/",
  },
};

// FAQ structured data — eligible for rich snippets in search results
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Combien de séances d'épilation laser faut-il ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En moyenne, 6 à 8 séances sont nécessaires pour obtenir une épilation laser définitive. Ce nombre varie selon la zone traitée, la couleur du poil et le type de peau.",
      },
    },
    {
      "@type": "Question",
      name: "L'épilation laser est-elle douloureuse ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La séance est légèrement inconfortable, souvent comparée à un élastique qui claque sur la peau. Nos équipements intègrent un système de refroidissement pour maximiser votre confort.",
      },
    },
    {
      "@type": "Question",
      name: "Le laser est-il remboursé par la Sécurité sociale ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Les traitements purement esthétiques (épilation laser, photorajeunissement) ne sont pas remboursés par l'Assurance maladie. Certaines mutuelles peuvent prendre en charge une partie des frais.",
      },
    },
    {
      "@type": "Question",
      name: "À quelle fréquence réaliser les séances laser ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Les séances sont espacées de 4 à 8 semaines selon la zone traitée et le cycle de croissance des poils.",
      },
    },
  ],
};

const services = [
  {
    slug: "epilation-laser",
    title: "Épilation laser",
    description:
      "Élimination définitive des poils indésirables sur visage et corps, adaptée à toutes les carnations.",
    icon: "✦",
  },
  {
    slug: "photorejuvenation",
    title: "Photorajeunissement",
    description:
      "Traitement des taches, rougeurs et ridules par lumière pulsée intense pour un teint unifié et éclairant.",
    icon: "✦",
  },
  {
    slug: "traitement-acne",
    title: "Traitement acné laser",
    description:
      "Réduction durable de l'acné et de ses cicatrices grâce aux dernières technologies laser fractionnées.",
    icon: "✦",
  },
  {
    slug: "soins-visage",
    title: "Soins du visage médicaux",
    description:
      "Peelings médicaux et soins sur-mesure pour améliorer texture, éclat et fermeté de votre peau.",
    icon: "✦",
  },
];

const stats = [
  { value: "10 ans", label: "d'expérience médicale" },
  { value: "+5 000", label: "patients traités" },
  { value: "98 %", label: "de satisfaction" },
  { value: "4 médecins", label: "qualifiés" },
];

export default function HomePage() {
  return (
    <>
      {/* JSON-LD for FAQ rich snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="bg-gradient-to-br from-[#f9f0f4] to-white py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 text-center">
          {/* Single H1 — primary keyword target */}
          <h1
            id="hero-heading"
            className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-[#1a1a2e] md:text-5xl"
          >
            Épilation Laser & Soins Esthétiques Médicaux à Paris
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[#555566]">
            Un centre médical de confiance pour votre épilation laser définitive,
            votre photorajeunissement et vos soins esthétiques. Médecins qualifiés,
            résultats durables.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="rounded-full bg-[#8b1a4a] px-8 py-3 font-semibold text-white transition-opacity hover:opacity-90"
            >
              Prendre rendez-vous
            </Link>
            <Link
              href="/services/"
              className="rounded-full border-2 border-[#8b1a4a] px-8 py-3 font-semibold text-[#8b1a4a] transition-colors hover:bg-[#8b1a4a] hover:text-white"
            >
              Découvrir nos soins
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust stats ─────────────────────────────────────────────────── */}
      <section
        aria-label="Chiffres clés"
        className="border-y border-gray-100 bg-white py-10"
      >
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 text-center md:grid-cols-4">
          {stats.map(({ value, label }) => (
            <li key={label}>
              <p className="text-3xl font-bold text-[#8b1a4a]">{value}</p>
              <p className="mt-1 text-sm text-[#555566]">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Services overview ───────────────────────────────────────────── */}
      <section
        aria-labelledby="services-heading"
        className="bg-[#f9f0f4] py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h2
            id="services-heading"
            className="mb-4 text-center text-3xl font-bold text-[#1a1a2e]"
          >
            Nos soins laser & esthétiques
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-[#555566]">
            Chaque traitement est personnalisé par nos médecins selon votre type
            de peau et vos objectifs.
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map(({ slug, title, description, icon }) => (
              <article
                key={slug}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="mb-3 text-2xl text-[#8b1a4a]" aria-hidden>
                  {icon}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-[#1a1a2e]">
                  {title}
                </h3>
                <p className="flex-1 text-sm text-[#555566]">{description}</p>
                {/* Descriptive link text — "En savoir plus sur [service]" beats "Lire plus" */}
                <Link
                  href={`/services/${slug}/`}
                  className="mt-4 text-sm font-medium text-[#8b1a4a] hover:underline"
                  aria-label={`En savoir plus sur ${title}`}
                >
                  En savoir plus →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why us ──────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="why-heading"
        className="bg-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2
                id="why-heading"
                className="mb-4 text-3xl font-bold text-[#1a1a2e]"
              >
                Pourquoi choisir notre centre médical laser ?
              </h2>
              <ul className="space-y-4 text-[#555566]">
                {[
                  "Médecins diplômés et formés aux dernières technologies laser",
                  "Équipements médicaux certifiés CE de dernière génération",
                  "Consultation médicale préalable incluse dans chaque bilan",
                  "Suivi personnalisé tout au long de votre parcours de soins",
                  "Centre agréé, soumis aux normes sanitaires strictes",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[#8b1a4a]"
                      aria-hidden
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/a-propos/"
                className="mt-8 inline-block text-sm font-semibold text-[#8b1a4a] hover:underline"
              >
                En savoir plus sur notre équipe →
              </Link>
            </div>
            {/* Placeholder image — replace with real clinic photo */}
            <div className="flex items-center justify-center rounded-2xl bg-[#f9f0f4]">
              <p className="p-16 text-center text-sm text-gray-400">
                [Photo de la clinique — 600×400 px minimum, format WebP]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="faq-heading"
        className="bg-[#f9f0f4] py-16 md:py-24"
      >
        <div className="mx-auto max-w-3xl px-4">
          <h2
            id="faq-heading"
            className="mb-8 text-center text-3xl font-bold text-[#1a1a2e]"
          >
            Questions fréquentes sur l&apos;épilation laser
          </h2>
          <dl className="space-y-6">
            {faqJsonLd.mainEntity.map((faq) => (
              <div
                key={faq.name}
                className="rounded-xl bg-white p-6 shadow-sm"
              >
                <dt className="font-semibold text-[#1a1a2e]">{faq.name}</dt>
                <dd className="mt-2 text-sm text-[#555566]">
                  {faq.acceptedAnswer.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="cta-heading"
        className="bg-[#8b1a4a] py-16 text-center text-white"
      >
        <div className="mx-auto max-w-2xl px-4">
          <h2 id="cta-heading" className="text-3xl font-bold">
            Prêt(e) à commencer votre traitement laser ?
          </h2>
          <p className="mt-3 text-white/80">
            Réservez votre consultation médicale gratuite dès maintenant.
          </p>
          <Link
            href="/contact/"
            className="mt-6 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#8b1a4a] transition-opacity hover:opacity-90"
          >
            Prendre rendez-vous
          </Link>
        </div>
      </section>
    </>
  );
}
