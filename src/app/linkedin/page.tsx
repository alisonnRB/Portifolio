import type { Metadata } from "next";
import Home from "@/components/Home";

// Mesma página inicial, num endereço só usado nos links do LinkedIn:
// no Vercel Web Analytics as visitas que chegam por lá aparecem como "/linkedin".
// Sem canonical apontando para "/": o LinkedIn trocaria o link pelo endereço canônico.
// O noindex já evita que o Google trate esta página como conteúdo duplicado.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function Page() {
  return <Home />;
}
