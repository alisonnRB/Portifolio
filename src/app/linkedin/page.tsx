import type { Metadata } from "next";
import Home from "@/components/Home";

// Mesma página inicial, num endereço só usado nos links do LinkedIn:
// no Vercel Web Analytics as visitas que chegam por lá aparecem como "/linkedin".
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <Home />;
}
