import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://www.laser-esthetiquemedical.fr/contact/";

export const metadata: Metadata = {
  title: "Contact & Rendez-vous — Centre Laser Paris",
  description:
    "Contactez notre centre médical laser à Paris pour prendre rendez-vous. Consultation médicale gratuite. Ouverts du lundi au samedi. Réponse sous 24h.",
  alternates: { canonical: CANONICAL },
  openGraph: { url: CANONICAL },
};

// ContactPage schema — helps Google show contact info in search results
const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact — Laser Esthétique Médical",
  url: CANONICAL,
  mainEntity: {
    "@type": "MedicalClinic",
    name: "Laser Esthétique Médical",
    telephone: "+33-1-XX-XX-XX-XX",
    email: "contact@laser-esthetiquemedical.fr",
    address: {
      "@type": "PostalAddress",
      streetAddress: "XX Rue XXXX",
      addressLocality: "Paris",
      postalCode: "75000",
      addressCountry: "FR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "17:00",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <nav aria-label="Fil d'Ariane" className="bg-gray-50 px-4 py-2 text-sm text-[#555566]">
        <ol className="mx-auto flex max-w-6xl gap-1">
          <li><Link href="/" className="hover:underline">Accueil</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-[#8b1a4a]">Contact</li>
        </ol>
      </nav>

      <section
        aria-labelledby="contact-heading"
        className="bg-gradient-to-br from-[#f9f0f4] to-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h1
            id="contact-heading"
            className="mb-4 text-4xl font-bold text-[#1a1a2e] md:text-5xl"
          >
            Prendre rendez-vous
          </h1>
          <p className="max-w-xl text-lg text-[#555566]">
            Contactez-nous pour réserver votre consultation médicale gratuite.
            Nos équipes vous répondent sous 24h.
          </p>
        </div>
      </section>

      <section aria-label="Informations de contact" className="bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">

          {/* Contact form — form is important for UX; a real backend is needed in production */}
          <div>
            <h2 className="mb-6 text-2xl font-bold text-[#1a1a2e]">
              Envoyer un message
            </h2>
            {/* NOTE: Replace action with your form backend endpoint (Formspree, Netlify Forms, etc.) */}
            <form
              action="#"
              method="POST"
              className="space-y-4"
              aria-label="Formulaire de contact"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-sm font-medium text-[#1a1a2e]"
                >
                  Nom et prénom *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-[#8b1a4a] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium text-[#1a1a2e]"
                >
                  Adresse e-mail *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-[#8b1a4a] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1 block text-sm font-medium text-[#1a1a2e]"
                >
                  Téléphone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-[#8b1a4a] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="mb-1 block text-sm font-medium text-[#1a1a2e]"
                >
                  Soin souhaité
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-[#8b1a4a] focus:outline-none"
                >
                  <option value="">Choisir un soin...</option>
                  <option value="epilation-laser">Épilation laser</option>
                  <option value="photorejuvenation">Photorajeunissement</option>
                  <option value="traitement-acne">Traitement acné</option>
                  <option value="soins-visage">Soins du visage</option>
                  <option value="autre">Autre / Je ne sais pas encore</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1 block text-sm font-medium text-[#1a1a2e]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-[#8b1a4a] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#8b1a4a] py-3 font-semibold text-white transition-opacity hover:opacity-90"
              >
                Envoyer ma demande
              </button>
            </form>
          </div>

          {/* Practical info — <address> element signals contact info to crawlers */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-[#1a1a2e]">
                Nos coordonnées
              </h2>
              <address
                className="not-italic space-y-3 text-[#555566]"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <p>
                  <strong className="text-[#1a1a2e]">Adresse :</strong>
                  <br />
                  <span itemProp="streetAddress">XX Rue XXXX</span>
                  <br />
                  <span itemProp="postalCode">75000</span>{" "}
                  <span itemProp="addressLocality">Paris</span>, France
                </p>
                <p>
                  <strong className="text-[#1a1a2e]">Téléphone :</strong>
                  <br />
                  <a
                    href="tel:+33100000000"
                    className="text-[#8b1a4a] hover:underline"
                    itemProp="telephone"
                  >
                    +33 (0)1 XX XX XX XX
                  </a>
                </p>
                <p>
                  <strong className="text-[#1a1a2e]">E-mail :</strong>
                  <br />
                  <a
                    href="mailto:contact@laser-esthetiquemedical.fr"
                    className="text-[#8b1a4a] hover:underline"
                  >
                    contact@laser-esthetiquemedical.fr
                  </a>
                </p>
              </address>
            </div>

            <div>
              <h3 className="mb-3 font-semibold text-[#1a1a2e]">Horaires d&apos;ouverture</h3>
              <dl className="space-y-1 text-sm text-[#555566]">
                {[
                  ["Lundi – Vendredi", "09h00 – 19h00"],
                  ["Samedi", "09h00 – 17h00"],
                  ["Dimanche", "Fermé"],
                ].map(([day, hours]) => (
                  <div key={day} className="flex justify-between">
                    <dt className="font-medium text-[#1a1a2e]">{day}</dt>
                    <dd>{hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Placeholder Google Map embed */}
            <div className="aspect-video w-full rounded-xl bg-gray-100 flex items-center justify-center text-sm text-gray-400">
              [Google Maps embed — Ajouter l&apos;iframe Google Maps ici]
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
