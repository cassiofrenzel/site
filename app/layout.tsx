import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/barlow-condensed/900.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { absoluteUrl, getRequestBaseUrl } from "@/lib/urls";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#B91617",
  colorScheme: "dark light",
};

export async function generateMetadata(): Promise<Metadata> {
  const base = await getRequestBaseUrl();
  const socialImage = absoluteUrl("/og.png", base);

  return {
    metadataBase: base,
    title: {
      default: "FBC Riograndense | Guri Teimoso",
      template: "%s | FBC Riograndense",
    },
    description:
      "Site institucional do Football Club Riograndense, de Rio Grande/RS. Guri Teimoso, desde 1909.",
    applicationName: "FBC Riograndense",
    keywords: [
      "FBC Riograndense",
      "Football Club Riograndense",
      "Guri Teimoso",
      "Rio Grande RS",
      "Campeão Gaúcho 1939",
    ],
    icons: {
      icon: "/brand/escudo-riograndense.jpeg",
      shortcut: "/brand/escudo-riograndense.jpeg",
      apple: "/brand/escudo-riograndense.jpeg",
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Football Club Riograndense",
      title: "FBC Riograndense | Guri Teimoso",
      description: "Desde 1909. Campeão Gaúcho de 1939. Rio Grande · RS.",
      images: [{ url: socialImage, width: 1731, height: 909, alt: "FBC Riograndense — Guri Teimoso" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "FBC Riograndense | Guri Teimoso",
      description: "Desde 1909. Campeão Gaúcho de 1939. Rio Grande · RS.",
      images: [socialImage],
    },
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: "Football Club Riograndense",
  foundingDate: "1909-07-11",
  sport: "Football",
  sameAs: [
    "https://www.instagram.com/fbcriograndensers/",
    "https://www.facebook.com/fbcriograndense/",
  ],
  location: {
    "@type": "Place",
    name: "Rio Grande, Rio Grande do Sul, Brasil",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body id="top">
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <RevealObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
