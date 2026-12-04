type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Renderiza datos estructurados (schema.org) en un <script type="application/ld+json">. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
