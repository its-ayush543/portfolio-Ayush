import Link from "next/link";
import { PROFILE } from "@/app/content";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience", wide: true },
  { label: "Skills", href: "/#skills", wide: true },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-20 bg-ground">
      <a
        href="#main"
        className="btn absolute left-4 top-2 z-30 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        <Link href="/" className="py-2 text-lg font-medium">
          Ayush
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`py-2.5 text-soft transition-colors hover:text-ink ${link.wide ? "hidden sm:block" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-8 text-soft">
        <p>Ayush, New Delhi</p>
        <a
          className="link py-2 text-ink"
          href={`${PROFILE.github}/portfolio-Ayush`}
        >
          Code for this site
        </a>
      </div>
    </footer>
  );
}
