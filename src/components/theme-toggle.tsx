"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return setTheme(next);

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), innerHeight - y);
    const root = document.documentElement;

    root.classList.add("theme-switch");
    const transition = document.startViewTransition(() =>
      flushSync(() => setTheme(next))
    );
    transition.ready
      .then(() =>
        root.animate(
          {
            clipPath: [
              `circle(0 at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: "cubic-bezier(0.77, 0, 0.175, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      )
      .catch(() => {});
    transition.finished.finally(() => root.classList.remove("theme-switch"));
  };

  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      className="-mr-3 grid size-11 place-items-center rounded-lg text-soft transition-colors hover:text-ink"
      onClick={toggle}
    >
      <Sun aria-hidden className="hidden size-[1.15rem] dark:block" />
      <Moon aria-hidden className="size-[1.15rem] dark:hidden" />
    </button>
  );
}
