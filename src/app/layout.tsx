import type { Metadata, Viewport } from "next";
import { Nav, SaveStatus } from "@/components/nav";
import { API } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Search expert roadmap", template: "%s | Search expert roadmap" },
  description: "A 30-day course on SEO, GEO and AEO with sourced lessons, practice, quizzes and a saved study record.",
  robots: { index: false }, // a private study tool: remove this line to let search engines list it
  appleWebApp: { title: "Search roadmap", capable: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light dark", themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fafafa" }, { media: "(prefers-color-scheme: dark)", color: "#141415" }] };

// The GitHub token lives in this browser, so scripts here may only connect to this site and to GitHub.
const CSP = `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' ${API}; object-src 'none'; base-uri 'none'; form-action 'none'`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>{process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={CSP} />}</head>
      <body>
        <a href="#main" className="btn fixed left-4 top-4 z-30 -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Nav />
        <main id="main" tabIndex={-1} className="px-4 pb-32 pt-8 sm:px-8 lg:ml-64 lg:px-10 lg:pb-16 lg:pt-10">
          <div className="mx-auto max-w-[72rem]">{children}<SaveStatus className="mt-16 lg:hidden" /></div>
        </main>
      </body>
    </html>
  );
}
