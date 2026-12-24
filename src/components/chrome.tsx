import { Link } from "@astryxdesign/core/Link";
import { PROFILE } from "@/app/content";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 bg-ground">
      <a
        href="#main"
        className="absolute left-4 top-3 z-30 -translate-y-24 rounded-lg bg-ink px-5 py-3 font-semibold text-ground focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="wrap">
        <SiteNav />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-soft">
      <p>Ayush, New Delhi</p>
      <Link href={`${PROFILE.github}/portfolio-Ayush`} hasUnderline>
        Code for this site
      </Link>
    </footer>
  );
}
