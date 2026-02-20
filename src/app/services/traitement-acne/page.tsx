import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://www.laser-esthetiquemedical.fr/services/traitement-acne/";

export const metadata: Metadata = {
  title: "Traitement Acné Laser Paris — Cicatrices & Acné Active",
  description:
    "Traitement laser de l'acné et des cicatrices d'acné à Paris. Laser fractionné et lumière bleue pour une peau nette. Médecins dermatologues. Résultats durables.",
  alternates: { canonical: CANONICAL },
  openGraph: { url: CANONICAL },
};

export default function TraitementAcnePage() {
  return (
    <>
      <nav aria-label="Fil d'Ariane" className="bg-gray-50 px-4 py-2 text-sm text-[#555566]">
        <ol className="mx-auto flex max-w-6xl gap-1">
          <li><Link href="/" className="hover:underline">Accueil</Link></li>
          <li aria-hidden>›</li>
          <li><Link href="/services/" className="hover:underline">Soins</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-[#8b1a4a]">Traitement acné</li>
        </ol>
      </nav>

      <section
        aria-labelledby="acne-heading"
        className="bg-gradient-to-br from-[#f9f0f4] to-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h1
            id="acne-heading"
            className="mb-4 max-w-2xl text-4xl font-bold text-[#1a1a2e] md:text-5xl"
          >
            Traitement Acné Laser à Paris
          </h1>
          <p className="max-w-2xl text-lg text-[#555566]">
            Nos médecins utilisent le laser fractionné et la lumière bleue pour
            traiter efficacement l&apos;acné active et réduire les cicatrices
            résiduelles. Un protocole sur-mesure pour une peau nette et
            reconstruite.
          </p>
          <Link
            href="/contact/"
            className="mt-6 inline-block rounded-full bg-[#8b1a4a] px-6 py-3 font-semibold text-white hover:opacity-90"
          >
            Consultation gratuite
          </Link>
        </div>
      </section>

      <section aria-labelledby="types-heading" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="types-heading" className="mb-6 text-2xl font-bold text-[#1a1a2e]">
            Types d&apos;acné traités par laser
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Acné inflammatoire active", desc: "Papules, pustules et nodules traités par lumière bleue antibactérienne et laser fractionné." },
              { title: "Cicatrices d'acné", desc: "Cicatrices atrophiques (type « boxcar » ou « ice pick ») atténuées par laser fractionné ablatif et non-ablatif." },
              { title: "Pores dilatés & peau grasse", desc: "Réduction de la taille des pores et régulation de la séborrhée par lasers spécifiques." },
            ].map(({ title, desc }) => (
              <div key={title} className="rounded-xl bg-[#f9f0f4] p-6">
                <h3 className="mb-2 font-semibold text-[#1a1a2e]">{title}</h3>
                <p className="text-sm text-[#555566]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#8b1a4a] py-14 text-center text-white">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="text-2xl font-bold">Dites adieu à l&apos;acné durablement</h2>
          <p className="mt-2 text-white/80">
            Nos médecins établissent un protocole laser personnalisé adapté à
            votre type d&apos;acné et votre phototype.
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
