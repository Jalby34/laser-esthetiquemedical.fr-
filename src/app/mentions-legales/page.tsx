import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Laser Esthétique Médical.",
  robots: { index: false }, // Legal pages don't need to rank
};

export default function MentionsLegalesPage() {
  return (
    <>
      <nav aria-label="Fil d'Ariane" className="bg-gray-50 px-4 py-2 text-sm text-[#555566]">
        <ol className="mx-auto flex max-w-6xl gap-1">
          <li><Link href="/" className="hover:underline">Accueil</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-[#8b1a4a]">Mentions légales</li>
        </ol>
      </nav>

      <article
        aria-labelledby="ml-heading"
        className="mx-auto max-w-3xl px-4 py-16 text-[#555566]"
      >
        <h1
          id="ml-heading"
          className="mb-8 text-3xl font-bold text-[#1a1a2e]"
        >
          Mentions légales
        </h1>

        <section aria-labelledby="editeur-heading" className="mb-8">
          <h2 id="editeur-heading" className="mb-2 text-xl font-semibold text-[#1a1a2e]">
            Éditeur du site
          </h2>
          <p>
            <strong>Laser Esthétique Médical</strong>
            <br />
            Forme juridique : [Forme juridique — ex. SAS, SELARL]
            <br />
            SIRET : [Numéro SIRET]
            <br />
            Adresse : XX Rue XXXX, 75000 Paris, France
            <br />
            Téléphone : +33 (0)1 XX XX XX XX
            <br />
            E-mail : contact@laser-esthetiquemedical.fr
            <br />
            Directeur de la publication : Dr. [Prénom Nom]
          </p>
        </section>

        <section aria-labelledby="hebergeur-heading" className="mb-8">
          <h2 id="hebergeur-heading" className="mb-2 text-xl font-semibold text-[#1a1a2e]">
            Hébergement
          </h2>
          <p>[Nom de l&apos;hébergeur, adresse, contact]</p>
        </section>

        <section aria-labelledby="propriete-heading" className="mb-8">
          <h2 id="propriete-heading" className="mb-2 text-xl font-semibold text-[#1a1a2e]">
            Propriété intellectuelle
          </h2>
          <p>
            L&apos;ensemble des contenus présents sur ce site (textes, images, logos)
            sont la propriété exclusive de Laser Esthétique Médical et sont
            protégés par les lois françaises et internationales relatives à la
            propriété intellectuelle.
          </p>
        </section>

        <section aria-labelledby="donnees-heading">
          <h2 id="donnees-heading" className="mb-2 text-xl font-semibold text-[#1a1a2e]">
            Données personnelles (RGPD)
          </h2>
          <p>
            Conformément au Règlement Général sur la Protection des Données
            (RGPD), vous disposez d&apos;un droit d&apos;accès, de rectification et de
            suppression des données vous concernant. Pour exercer ces droits,
            contactez-nous à :{" "}
            <a
              href="mailto:contact@laser-esthetiquemedical.fr"
              className="text-[#8b1a4a] hover:underline"
            >
              contact@laser-esthetiquemedical.fr
            </a>
            .
          </p>
        </section>
      </article>
    </>
  );
}
