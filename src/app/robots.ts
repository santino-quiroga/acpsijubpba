import type { MetadataRoute } from "next";
import { obtenerUrlSitio } from "@/lib/site-url";

const SITE_URL = obtenerUrlSitio();

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /ingresar no va acá: tiene `noindex`, y Google solo puede verlo si se
      // le permite entrar. Bloqueada, igual podría aparecer en resultados.
      disallow: ["/admin"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
