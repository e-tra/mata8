import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Empresa MATA8 Mataró | 10+ Años Vaciando Locales Comerciales",
  description: "Conoce MATA8, empresa líder en vaciado de locales comerciales en Mataró desde 2014. +10 años experiencia, +500 proyectos completados. ☎️ 609 93 65 90",
  openGraph: {
    title: "Empresa MATA8 | Líderes en Vaciado de Locales Mataró", 
    description: "Más de 10 años especializados en vaciado de locales comerciales en Mataró. Empresa consolidada con equipo profesional y certificaciones.",
    url: "https://mata8.es/empresa"
  }
};

export default function EmpresaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}