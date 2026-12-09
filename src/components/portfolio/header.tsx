import { useEffect, useState } from "react";
import { studio } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="text-sm font-medium tracking-wide">
          {studio.name}
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="min-h-11 px-3 py-2 text-sm">
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="tap min-h-11 px-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="site-menu" className={cn("menu-panel", open && "is-open")} inert={!open}>
        <nav className="mx-auto grid max-w-6xl px-5 py-2" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display py-3 text-3xl"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
