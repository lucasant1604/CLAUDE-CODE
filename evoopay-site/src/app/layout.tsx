import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { COMPANY, LINKS, SITE_URL } from "@/site/content";
import { Motion } from "@/site/motion";

const title = "EvooPay | Pagamentos por PIX, cartão e cripto";
const description = "Receba por PIX, cartão de crédito e criptomoedas numa só conta, com API, painel em tempo real e suporte humano 24 horas, em português.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: "EvooPay", title, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: "Painel da EvooPay" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};
export const viewport: Viewport = { themeColor: "#0e0726", colorScheme: "dark", width: "device-width", initialScale: 1 };

const org = {
  "@context": "https://schema.org", "@type": "Organization",
  name: COMPANY.name, legalName: COMPANY.legal, url: SITE_URL, logo: `${SITE_URL}/icon.svg`, email: LINKS.email,
  taxID: COMPANY.cnpj, sameAs: [LINKS.instagram, LINKS.linkedin, LINKS.youtube],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-action focus:px-4 focus:py-2">Pular para o conteúdo</a>
        <Motion>{children}</Motion>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
