import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Regalarte | Regalos premium en Argentina",
  description: "Tienda online de regalos premium, velas, aromas, tazas, bazar, juguetes, electronica y regalos empresariales.",
  openGraph: {
    title: "Regalarte | Regalos premium en Argentina",
    description: "Encontrá regalos elegidos con intención, con envíos a toda Argentina y retiro en local.",
    type: "website",
    locale: "es_AR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}