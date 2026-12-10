// src/components/Seo.jsx
import { Helmet } from "react-helmet-async";

export default function Seo({ title, description, path }) {
  const url = `https://tanishqindianrestaurant.com${path}`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
}