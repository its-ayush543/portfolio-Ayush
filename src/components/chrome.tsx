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
    <header className="sticky top-0 z-20 bg-ground/95 backdrop-blur">
      <a
        href="#main"
        className="btn absolute left-4 top-2 z-30 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        <Link href="/" className="display py-2 text-2xl">
          Ayush
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`py-2.5 font-medium text-soft transition-colors hover:text-ink ${link.wide ? "hidden sm:block" : ""}`}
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
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-soft">
      <p>Ayush, New Delhi</p>
      <a
        className="link py-2 text-ink"
        href={`${PROFILE.github}/portfolio-Ayush`}
      >
        Code for this site
      </a>
    </footer>
  );
}
