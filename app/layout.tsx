import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andrés Ceferino — Senior Software Engineer",
  description: "Portafolio de Andrés Ceferino: Senior Software Engineer (Full Stack, Android e IA). Proyectos, experiencia y habilidades.",
  icons: { icon: "favicon.svg", shortcut: "favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
