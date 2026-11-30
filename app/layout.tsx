import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Enzo Lebas — Développeur Informatique | CV Éco-conçu",
  description:
    "CV en ligne éco-responsable d'Enzo Lebas, étudiant en 3e année de BUT Informatique à l'IUT de Lens. Recherche de stage à partir du 15 mars 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900 font-sans selection:bg-emerald-200">
        {children}
      </body>
    </html>
  );
}