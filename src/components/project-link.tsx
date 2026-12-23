"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ComponentProps, type MouseEvent, useEffect } from "react";

let settle: (() => void) | undefined;

/** Tells a running page transition that the new page is on screen. Rendered once, in the layout. */
export function NavigationSettled() {
  const pathname = usePathname();
  useEffect(() => {
    settle?.();
    settle = undefined;
  }, [pathname]);
  return null;
}

/** A normal link that also animates the change of page where the browser can. */
export function ProjectLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();

  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    event.preventDefault();
    const transition = document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          settle = resolve;
          // The page is frozen until this resolves, so never wait long.
          setTimeout(resolve, 700);
          router.push(href);
        })
    );
    // A skipped transition still navigates.
    transition.ready.catch(() => {});
  };

  return <Link href={href} onClick={go} {...props} />;
}
