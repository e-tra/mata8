import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contacto MATA8 Mataró | Presupuesto Vaciado Locales Gratis",
  description: "Contacta con MATA8 para vaciado de locales comerciales en Mataró. Presupuesto gratuito en 24h. ☎️ 609 93 65 90 | WhatsApp disponible.",
  openGraph: {
    title: "Contacto MATA8 | Presupuesto Vaciado Locales Mataró",
    description: "Solicita presupuesto gratuito para vaciado de locales comerciales en Mataró. Respuesta en menos de 24 horas.",
    url: "https://mata8.es/contacto"
  }
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}