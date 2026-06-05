import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "@/components/providers/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ElectroLearn – Laboratorio de Electrónica Digital",
  description: "Plataforma educativa para aprender electrónica y Arduino con proyectos, simulaciones Tinkercad y herramientas profesionales.",
  metadataBase: new URL("https://electrolearn.demo"),
  openGraph: {
    title: "ElectroLearn – Laboratorio de Electrónica Digital",
    description: "Aprende electrónica con proyectos interactivos, simulaciones y checklists paso a paso.",
    type: "website",
    locale: "es_MX",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ElectroLearn Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ElectroLearn – Laboratorio de Electrónica Digital",
    description: "Aprende electrónica con proyectos interactivos y simulaciones en tiempo real.",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-[var(--bg)] text-[var(--text)] min-h-screen flex flex-col selection:bg-[rgba(0,212,170,0.25)] selection:text-[#00d4aa] transition-colors duration-300`}
      >
        <Providers>
          <Header />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
