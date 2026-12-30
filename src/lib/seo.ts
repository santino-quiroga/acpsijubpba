import type { Metadata } from "next";

export const NOMBRE_COMPLETO =
  "Asociación Civil Psicólogos Jubilados y Pensionados de la Provincia de Buenos Aires";
export const SIGLA = "ACPSIJUPBA";

export const DESCRIPCION_SITIO =
  "Asociación civil de psicólogos jubilados y pensionados de la Provincia de Buenos Aires. Actividades, cultura, turismo, temas legales y cómo asociarte.";

/** Otras formas en que la gente puede buscar a la asociación. */
export const NOMBRES_ALTERNATIVOS = [
  SIGLA,
  "Psicólogos Jubilados de la Provincia de Buenos Aires",
  "Asociación de Psicólogos Jubilados de la Provincia de Buenos Aires",
];

// Next reemplaza `openGraph` entero (no lo combina) cuando una página define
// el suyo, así que estos valores se reutilizan en cada lugar que lo haga.
export const OPEN_GRAPH_BASE = {
  siteName: SIGLA,
  locale: "es_AR",
  type: "website",
} satisfies Metadata["openGraph"];

/**
 * Metadata de los listados paginados. Cada página es su propia canónica; el
 * filtro por comisión no, porque repite contenido del listado completo.
 */
export function metadataListado(opciones: {
  titulo: string;
  descripcion: string;
  ruta: string;
  pagina: number;
  filtrado: boolean;
}): Metadata {
  const { titulo, descripcion, ruta, pagina, filtrado } = opciones;
  const conPagina = pagina > 1 && !filtrado;
  return {
    title: conPagina ? `${titulo} (página ${pagina})` : titulo,
    description: descripcion,
    alternates: { canonical: conPagina ? `${ruta}?pagina=${pagina}` : ruta },
  };
}
