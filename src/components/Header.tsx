// Header — semantic <header> + <nav> with proper ARIA labels.
// Google uses anchor text and nav structure to understand site hierarchy.

import Link from "next/link";

const navLinks = [
  { href: "/services/", label: "Nos soins" },
  { href: "/services/epilation-laser/", label: "Épilation laser" },
  { href: "/services/photorejuvenation/", label: "Photorajeunissement" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm" role="banner">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo as <h2> prevents competing with the page's <h1> */}
        <Link
          href="/"
          className="text-xl font-bold text-[#8b1a4a]"
          aria-label="Laser Esthétique Médical — Accueil"
        >
          Laser Esthétique Médical
        </Link>

        {/* Primary navigation — each link uses descriptive text (no "click here") */}
        <nav aria-label="Navigation principale">
          <ul className="hidden gap-6 text-sm font-medium text-[#1a1a2e] md:flex">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="transition-colors hover:text-[#8b1a4a]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA button */}
        <Link
          href="/contact/"
          className="hidden rounded-full bg-[#8b1a4a] px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 md:inline-flex"
        >
          Prendre rendez-vous
        </Link>
      </div>
    </header>
  );
}
