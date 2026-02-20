// Footer — semantic <footer> with <address>, internal links and schema-friendly markup.
// Footer links reinforce the site's internal link architecture for crawlers.

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-gray-200 bg-[#1a1a2e] text-gray-300"
      role="contentinfo"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        {/* Brand column */}
        <div>
          <p className="mb-2 text-lg font-bold text-white">
            Laser Esthétique Médical
          </p>
          <p className="text-sm leading-relaxed">
            Centre médical spécialisé en épilation laser et soins esthétiques
            médicaux à Paris.
          </p>
        </div>

        {/* Services links — reinforces topical authority */}
        <nav aria-label="Liens services">
          <p className="mb-3 font-semibold text-white">Nos soins</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services/epilation-laser/" className="hover:text-white">
                Épilation laser
              </Link>
            </li>
            <li>
              <Link href="/services/photorejuvenation/" className="hover:text-white">
                Photorajeunissement
              </Link>
            </li>
            <li>
              <Link href="/services/traitement-acne/" className="hover:text-white">
                Traitement acné laser
              </Link>
            </li>
            <li>
              <Link href="/services/soins-visage/" className="hover:text-white">
                Soins du visage
              </Link>
            </li>
          </ul>
        </nav>

        {/* Contact — schema.org PostalAddress markup via <address> */}
        <div>
          <p className="mb-3 font-semibold text-white">Contact</p>
          <address className="not-italic text-sm leading-relaxed">
            <span itemProp="streetAddress">XX Rue XXXX</span>
            <br />
            <span itemProp="postalCode">75000</span>{" "}
            <span itemProp="addressLocality">Paris</span>, France
            <br />
            <a
              href="tel:+33100000000"
              className="hover:text-white"
              itemProp="telephone"
            >
              +33 (0)1 XX XX XX XX
            </a>
            <br />
            <a
              href="mailto:contact@laser-esthetiquemedical.fr"
              className="hover:text-white"
            >
              contact@laser-esthetiquemedical.fr
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
        © {year} Laser Esthétique Médical — Tous droits réservés |{" "}
        <Link href="/mentions-legales/" className="hover:text-white">
          Mentions légales
        </Link>
      </div>
    </footer>
  );
}
