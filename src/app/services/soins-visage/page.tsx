import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://www.laser-esthetiquemedical.fr/services/soins-visage/";

export const metadata: Metadata = {
  title: "Soins du Visage Médicaux Paris — Peelings & Anti-âge",
  description:
    "Soins du visage médicaux à Paris : peelings aux acides, soins hydratants profonds et traitements anti-âge sur-mesure par nos médecins esthétiques. Résultats visibles.",
  alternates: { canonical: CANONICAL },
  openGraph: { url: CANONICAL },
};

export default function SoinsVisagePage() {
  return (
    <>
      <nav aria-label="Fil d'Ariane" className="bg-gray-50 px-4 py-2 text-sm text-[#555566]">
        <ol className="mx-auto flex max-w-6xl gap-1">
          <li><Link href="/" className="hover:underline">Accueil</Link></li>
          <li aria-hidden>›</li>
          <li><Link href="/services/" className="hover:underline">Soins</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-[#8b1a4a]">Soins du visage</li>
        </ol>
      </nav>

      <section
        aria-labelledby="sv-heading"
        className="bg-gradient-to-br from-[#f9f0f4] to-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h1
            id="sv-heading"
            className="mb-4 max-w-2xl text-4xl font-bold text-[#1a1a2e] md:text-5xl"
          >
            Soins du Visage Médicaux à Paris
          </h1>
          <p className="max-w-2xl text-lg text-[#555566]">
            Nos médecins formulent des soins du visage sur-mesure — peelings
            chimiques, soins hydratants profonds et traitements anti-âge — pour
            améliorer texture, éclat et fermeté de votre peau.
          </p>
          <Link
            href="/contact/"
            className="mt-6 inline-block rounded-full bg-[#8b1a4a] px-6 py-3 font-semibold text-white hover:opacity-90"
          >
            Consultation gratuite
          </Link>
        </div>
      </section>

      <section aria-labelledby="soins-heading" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="soins-heading" className="mb-8 text-2xl font-bold text-[#1a1a2e]">
            Nos soins visage médicaux
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Peeling aux acides (AHA / TCA)",
                desc: "Exfoliation chimique contrôlée pour éliminer les cellules mortes, unifier le teint et stimuler le renouvellement cellulaire. Adapté à tous les phototypes.",
              },
              {
                title: "Soin hydratant profond médical",
                desc: "Protocole intensif à base d'acide hyaluronique et de vitamines pour restaurer le film hydrolipidique et redonner de l'éclat.",
              },
              {
                title: "Traitement anti-âge sur-mesure",
                desc: "Combinaison de soins actifs (rétinol, peptides, DMAE) personnalisée par notre médecin pour lutter contre le relâchement et les rides.",
              },
              {
                title: "Soin éclat & unification du teint",
                desc: "Cocktail de vitamines C et d'actifs antioxydants pour corriger les imperfections et booster la luminosité de la peau.",
              },
            ].map(({ title, desc }) => (
              <article key={title} className="rounded-xl border border-gray-100 bg-[#f9f0f4] p-6">
                <h3 className="mb-2 font-semibold text-[#1a1a2e]">{title}</h3>
                <p className="text-sm text-[#555566]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#8b1a4a] py-14 text-center text-white">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="text-2xl font-bold">Offrez à votre peau les meilleurs soins</h2>
          <p className="mt-2 text-white/80">
            Consultation médicale pour définir le protocole idéal à votre peau.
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
