import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AM — Software Developer",
  description: "Portafolio de AM: proyectos, habilidades y experimentos de software.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
