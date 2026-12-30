import type { Metadata } from "next";
import { ListadoNoticiasPaginado } from "@/components/publico/ListadoNoticiasPaginado";
import { metadataListado } from "@/lib/seo";

type Props = {
  searchParams: Promise<{ [clave: string]: string | string[] | undefined }>;
};

async function leerParametros(searchParams: Props["searchParams"]) {
  const parametros = await searchParams;
  return {
    pagina: Math.max(1, Number(parametros.pagina) || 1),
    comisionId:
      typeof parametros.comision === "string" ? parametros.comision : undefined,
  };
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { pagina, comisionId } = await leerParametros(searchParams);
  return metadataListado({
    titulo: "Actividades realizadas",
    descripcion:
      "Actividades realizadas por ACPSIJUPBA, la asociación de psicólogos jubilados y pensionados de la Provincia de Buenos Aires.",
    ruta: "/actividades/realizadas",
    pagina,
    filtrado: Boolean(comisionId),
  });
}

export default async function PaginaActividadesRealizadas({ searchParams }: Props) {
  const { pagina, comisionId } = await leerParametros(searchParams);

  return <ListadoNoticiasPaginado tipo="realizadas" pagina={pagina} comisionId={comisionId} />;
}
