type JsonLdValue = Record<string, unknown> | Array<Record<string, unknown>>;

export function PageJsonLd({ data }: { data: JsonLdValue }) {
  const graph = Array.isArray(data) ? data : [data];
  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
      }}
    />
  );
}
