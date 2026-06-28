import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Romeo Beauty Experts | Centro de Belleza Integral en Madrid, Cundinamarca",
  description:
    "ROMEO Beauty Experts: Tu centro de belleza integral. Peluquería, spa de uñas, cejas, pestañas y maquillaje en Madrid, Cundinamarca. Reserva tu cita.",
  keywords: [
    "peluquería Madrid Cundinamarca",
    "spa de uñas",
    "cejas",
    "pestañas",
    "Romeo Beauty Experts",
    "salón de belleza",
    "barbería",
    "manicure",
    "pedicure",
  ],
  openGraph: {
    title: "Romeo Beauty Experts | Centro de Belleza Integral",
    description:
      "Tu centro de belleza integral en Madrid, Cundinamarca. Peluquería, spa de uñas, cejas y pestañas.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-luxury-black text-luxury-white antialiased">
        {children}
      </body>
    </html>
  );
}
