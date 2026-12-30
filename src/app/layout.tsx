import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Lora } from "next/font/google";
import { DESCRIPCION_SITIO, OPEN_GRAPH_BASE } from "@/lib/seo";
import { obtenerUrlSitio } from "@/lib/site-url";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const SITE_URL = obtenerUrlSitio();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ACPSIJUPBA | Psicólogos Jubilados de la Provincia de Buenos Aires",
    template: "%s | ACPSIJUPBA",
  },
  description: DESCRIPCION_SITIO,
  openGraph: OPEN_GRAPH_BASE,
  // Código de Google Search Console (método "Etiqueta HTML"). Sin la
  // variable cargada, la etiqueta no se genera.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

// Aplica antes del primer pintado la escala de texto guardada por el control
// A−/A+ (ControlTipografia.tsx), para que no haya un salto visible al cargar.
const SCRIPT_ESCALA_TEXTO = `(function () {
  try {
    var niveles = [1, 1.15, 1.3];
    var guardado = window.localStorage.getItem("acp-escala-texto");
    var indice = guardado ? parseInt(guardado, 10) : 0;
    if (indice >= 0 && indice <= 2) {
      document.documentElement.style.setProperty("--escala-texto", String(niveles[indice]));
    }
  } catch (error) {}
})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-AR"
      className={`${atkinson.variable} ${lora.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_ESCALA_TEXTO }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
