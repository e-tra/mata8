import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "FAQ MATA8 Mataró | Preguntas Vaciado Locales Comerciales",
  description: "Resuelve dudas sobre vaciado de locales comerciales en Mataró. Precios, tiempos, certificados y más. Respuestas de expertos MATA8. ☎️ 609 93 65 90",
  openGraph: {
    title: "FAQ MATA8 | Preguntas Vaciado Locales Comerciales Mataró",
    description: "Respuestas a preguntas frecuentes sobre vaciado de locales comerciales, oficinas y naves industriales en Mataró.",
    url: "https://mata8.es/faq"
  }
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}