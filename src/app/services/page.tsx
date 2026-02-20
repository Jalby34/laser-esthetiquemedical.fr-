import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nos soins laser & esthétiques médicaux",
  description:
    "Découvrez tous nos soins laser : épilation définitive, photorajeunissement, traitement acné et soins du visage médicaux à Paris. Consultations par médecins diplômés.",
  alternates: {
    canonical: "https://www.laser-esthetiquemedical.fr/services/",
  },
};

const services = [
  {
    slug: "epilation-laser",
    title: "Épilation laser définitive",
    tagline: "Dites adieu aux poils indésirables durablement",
    description:
      "L'épilation laser est la solution la plus efficace pour se débarrasser définitivement des poils. Nos médecins adaptent le protocole à votre type de peau et à la zone traitée.",
    zones: ["Aisselles", "Bikini", "Jambes", "Visage", "Dos", "Torse"],
  },
  {
    slug: "photorejuvenation",
    title: "Photorajeunissement IPL",
    tagline: "Uniform your skin tone and reduce signs of aging",
    description:
      "La lumière pulsée intense (IPL) traite les taches pigmentaires, les rougeurs et les ridules superficielles pour retrouver un teint éclatant et unifié.",
    zones: ["Taches brunes", "Couperose", "Télangiectasies", "Ridules", "Teint terne"],
  },
  {
    slug: "traitement-acne",
    title: "Traitement acné laser",
    tagline: "Réduisez l'acné et ses cicatrices en profondeur",
    description:
      "Le laser fractionné cible les glandes sébacées et stimule le renouvellement cutané pour traiter l'acné active et atténuer les cicatrices résiduelles.",
    zones: ["Acné active", "Cicatrices d'acné", "Pores dilatés", "Peau grasse"],
  },
  {
    slug: "soins-visage",
    title: "Soins du visage médicaux",
    tagline: "Des soins sur-mesure pour votre peau",
    description:
      "Peelings médicaux aux acides et soins personnalisés par nos médecins pour améliorer la texture, l'éclat et la fermeté de votre peau.",
    zones: ["Peeling aux acides", "Soin hydratant profond", "Anti-âge", "Éclat du teint"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section
        aria-labelledby="services-page-heading"
        className="bg-gradient-to-br from-[#f9f0f4] to-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h1
            id="services-page-heading"
            className="mb-4 text-4xl font-bold text-[#1a1a2e]"
          >
            Nos soins laser &amp; esthétiques médicaux
          </h1>
          <p className="max-w-2xl text-lg text-[#555566]">
            Chaque soin est réalisé par des médecins diplômés avec des
            équipements certifiés. Une consultation médicale préalable est
            incluse pour établir un protocole personnalisé.
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl space-y-12 px-4">
          {services.map(({ slug, title, tagline, description, zones }) => (
            <article
              key={slug}
              className="grid gap-8 rounded-2xl border border-gray-100 p-8 shadow-sm md:grid-cols-3"
            >
              <div className="md:col-span-2">
                <p className="mb-1 text-sm font-medium uppercase tracking-wider text-[#8b1a4a]">
                  {tagline}
                </p>
                <h2 className="mb-3 text-2xl font-bold text-[#1a1a2e]">
                  {title}
                </h2>
                <p className="text-[#555566]">{description}</p>
                <Link
                  href={`/services/${slug}/`}
                  className="mt-4 inline-block text-sm font-semibold text-[#8b1a4a] hover:underline"
                  aria-label={`En savoir plus sur ${title}`}
                >
                  Voir le détail du soin →
                </Link>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-[#1a1a2e]">
                  Zones &amp; indications
                </p>
                <ul className="space-y-1">
                  {zones.map((zone) => (
                    <li
                      key={zone}
                      className="flex items-center gap-2 text-sm text-[#555566]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8b1a4a]" aria-hidden />
                      {zone}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#8b1a4a] py-14 text-center text-white">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="text-2xl font-bold">
            Vous ne savez pas quel soin choisir ?
          </h2>
          <p className="mt-2 text-white/80">
            Réservez une consultation médicale gratuite — nos médecins vous
            orientent vers le traitement le plus adapté.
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
