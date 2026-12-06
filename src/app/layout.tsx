import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/maven-pro";
import "./globals.css";
import TransitionProvider from "@/components/ui/Transition";

const luckiest = localFont({
  src: "./fonts/LuckiestGuy-Regular.ttf",
  variable: "--font-luckiest",
  display: "swap",
});

// Usada para montar os links absolutos da prévia ao compartilhar o site.
const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_ENV === "production" ? "https://alisonbatista.vercel.app" : "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:8080");

const title = "Álison Batista · Desenvolvedor Backend Python e IAM";
const description =
  "Portfólio de Álison Batista, desenvolvedor backend Python e identidade digital (OpenID Federation, OIDC, SAML) no GT-BAITA, com projetos full stack em React, Next.js e Laravel.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#262626" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={luckiest.variable}>
      <body suppressHydrationWarning>
        <noscript>
          <style>{`.loader{display:none}.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <TransitionProvider>{children}</TransitionProvider>
        <div className="film" aria-hidden="true" />
      </body>
    </html>
  );
}
