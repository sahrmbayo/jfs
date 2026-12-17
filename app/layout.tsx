import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { getContent } from "@/lib/content";
import { absoluteUrl } from "@/lib/share";
import "./globals.css";

const { site, meta, ui } = getContent();

// Defaults only; each page sets its own title and full Open Graph/Twitter tags
// via buildMetadata(), because nested openGraph objects are replaced, not merged.
export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: { template: meta.titleTemplate, default: meta.defaultTitle },
  description: site.description,
  applicationName: site.candidateName,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#085a2c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className="h-full" data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">
        <SkipLink label={ui.skipToContent} />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
