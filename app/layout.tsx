import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import QuickExit from "@/components/QuickExit";

// Placeholder faces; next/font self-hosts them at build (no third-party requests).
const headingFont = Source_Serif_4({
  variable: "--font-heading-face",
  subsets: ["latin"],
});

const bodyFont = Inter({
  variable: "--font-body-face",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Valor Horses for Heroes",
    template: "%s | Valor Horses for Heroes",
  },
  description:
    "Trauma therapy for veterans, first responders, and survivors in eastern North Carolina.",
  // Preview build: never index.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-3 focus:text-primary focus:shadow-lg"
        >
          Skip to content
        </a>
        <QuickExit />
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
