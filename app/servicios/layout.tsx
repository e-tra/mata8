import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Servicios MATA8 Mataró | Vaciado Locales, Oficinas y Naves",
  description: "Servicios de vaciado en Mataró: locales comerciales, oficinas y naves industriales. Limpieza, gestión de residuos y transporte certificado. ☎️ 609 93 65 90",
  openGraph: {
    title: "Servicios MATA8 | Vaciado Profesional en Mataró",
    description: "Vaciado de locales comerciales, oficinas y naves industriales en Mataró. Servicios integrales con limpieza y gestión certificada de residuos.",
    url: "https://mata8.es/servicios"
  }
};

export default function ServiciosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}