"use client";

import { IconButton } from "@astryxdesign/core/IconButton";
import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";

/** The phone menu loads the first time it is opened. */
const MobileNav = dynamic(() =>
  import("@astryxdesign/core/MobileNav").then((module) => module.MobileNav)
);

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export function SiteNav() {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Main"
        className="flex h-[4.5rem] items-center justify-between"
      >
        <Link href="/" className="display py-2 text-2xl">
          Ayush
        </Link>
        <div className="flex items-center gap-2">
          <div className="hidden gap-8 pr-4 sm:flex">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="py-2.5 font-medium text-soft transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
          <IconButton
            label="Open menu"
            variant="ghost"
            className="sm:hidden"
            icon={<Menu aria-hidden className="size-6" />}
            onClick={() => {
              setLoaded(true);
              setOpen(true);
            }}
          />
        </div>
      </nav>
      {loaded && (
        <MobileNav
          isOpen={open}
          onOpenChange={setOpen}
          side="end"
          label="Menu"
          header="Menu"
        >
          <ul className="px-4 pb-6">
            {LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="display block py-3.5 text-3xl"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </MobileNav>
      )}
    </>
  );
}
