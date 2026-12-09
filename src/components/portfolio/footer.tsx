import { studio } from "@/data/portfolio";

const index = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <a href="#top" className="footer-name inline-block">
          {studio.name}
        </a>
        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          <div>
            <p className="text-sm on-ink-muted">Index</p>
            <ul className="mt-4 space-y-2">
              {index.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link inline-flex min-h-11 items-center">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm on-ink-muted">Studio</p>
            <p className="mt-4">{studio.location}</p>
            <p className="mt-2">
              <a href={`mailto:${studio.email}`} className="footer-link">
                {studio.email}
              </a>
            </p>
            <p className="mt-4 text-sm on-ink-muted">Replies within a week.</p>
          </div>
          <div>
            <p className="text-sm on-ink-muted">Colophon</p>
            <p className="mt-4 text-sm leading-normal">
              Set in Fraunces and Outfit. Designed and built as one practice.
            </p>
            <p className="mt-4 text-sm on-ink-muted tabular-nums">© 2026 {studio.name}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
