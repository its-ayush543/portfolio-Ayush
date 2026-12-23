import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Hanken_Grotesk } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { NavigationSettled } from "@/components/project-link";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-hanken",
});

const title = "Ayush, Junior Analyst testing banking software";
const description =
  "Ayush tests banking integrations at FNZ, builds automated tests with Python and Playwright, and makes web apps.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s, by Ayush" },
  description,
  alternates: { canonical: "./" },
  openGraph: { title, description, url: "./", type: "website" },
  twitter: { card: "summary_large_image" },
  authors: [{ name: "Ayush", url: SITE_URL }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={hanken.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NavigationSettled />
          <SiteHeader />
          {children}
          <SiteFooter />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
