interface SchemaProps {
  title: string;
  description: string;
  url: string;
  image: string;
  author?: string;
  publishedTime?: string;
}

export function SEOSchema({
  title,
  description,
  url,
  image,
  author = "Infant Raj S",
  publishedTime,
}: SchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: title,
    description,
    url,
    image,
    author: {
      "@type": "Person",
      name: author,
    },
    ...(publishedTime && { datePublished: publishedTime }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
