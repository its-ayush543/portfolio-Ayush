import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Archivo } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

const title = "Ayush, Junior Analyst testing banking software";
const description =
  "Ayush tests banking integrations at FNZ, builds automated tests with Python and Playwright, and makes web apps. Try to break the payment form.";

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
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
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
