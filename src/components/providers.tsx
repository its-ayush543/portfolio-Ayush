"use client";

import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { ThemeProvider, useTheme } from "next-themes";
import Link from "next/link";
import type { ReactNode } from "react";
import { defaultThemeSlug, themes } from "@/astryx-themes";

function AstryxTheme({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const mode =
    resolvedTheme === "light" || resolvedTheme === "dark"
      ? resolvedTheme
      : "system";
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AstryxTheme>{children}</AstryxTheme>
    </ThemeProvider>
  );
}
