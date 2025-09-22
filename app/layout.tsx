
import type { Metadata } from "next";
import "./globals.css";
import CookieBanner from "../components/CookieBanner";
import ScrollToTopButton from "../components/ScrollToTopButton";

export const metadata: Metadata = {
  title: "MATA8 - Vaciado Locales Comerciales Mataró | Presupuesto Gratis",
  description: "Empresa especializada en vaciado de locales comerciales en Mataró. Servicio profesional, limpieza y gestión certificada de residuos. ☎️ 609 93 65 90",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link 
          href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css" 
          rel="stylesheet" 
        />
        <link 
          rel="preconnect" 
          href="https://fonts.googleapis.com" 
        />
        <link 
          rel="preconnect" 
          href="https://fonts.gstatic.com" 
          crossOrigin="anonymous" 
        />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="font-sans antialiased bg-white">
        {children}
        <CookieBanner />
        <ScrollToTopButton />
      </body>
    </html>
  );
}
