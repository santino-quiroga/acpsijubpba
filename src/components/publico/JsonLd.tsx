/**
 * Datos estructurados para buscadores. Se escapa "<" porque los datos pueden
 * venir del panel: un "</script>" en un título cerraría la etiqueta.
 */
export function JsonLd({ datos }: { datos: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(datos).replace(/</g, "\\u003c"),
      }}
    />
  );
}
