import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { obtenerNoticiaPorSlug } from "@/lib/noticias";
import { DetalleNoticia } from "@/components/publico/DetalleNoticia";
import { OPEN_GRAPH_BASE } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await obtenerNoticiaPorSlug(slug);

  if (!noticia || noticia.estado !== "PUBLICADA") {
    return { title: "Actividad no encontrada" };
  }

  return {
    title: noticia.titulo,
    description: noticia.resumen,
    alternates: { canonical: `/actividades/${noticia.slug}` },
    openGraph: {
      ...OPEN_GRAPH_BASE,
      type: "article",
      title: noticia.titulo,
      description: noticia.resumen,
      ...(noticia.imagenUrl ? { images: [noticia.imagenUrl] } : {}),
    },
  };
}

export default async function PaginaDetalleNoticia({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const noticia = await obtenerNoticiaPorSlug(slug);

  // Un borrador responde 404 públicamente (sección 7.7); los admins lo ven
  // desde /admin/actividades/[id]/vista-previa.
  if (!noticia || noticia.estado !== "PUBLICADA") notFound();

  return <DetalleNoticia noticia={noticia} />;
}
