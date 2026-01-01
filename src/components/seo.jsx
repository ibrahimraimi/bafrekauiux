import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "Babatunde Yusuf - Brand & Product Designer",
  description = "Brand and product designer working with clients globally. Specializing in branding, product design, and design systems.",
  image = "https://bafrekauiux.studio21.studio/opengraph-image.png",
  url = "https://bafrekauiux.studio21.studio",
  type = "website",
  schemas = [],
}) => {
  const siteTitle = "Babatunde Yusuf Portfolio";
  const fullTitle = title === siteTitle ? title : `${title} | ${siteTitle}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={siteTitle} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Structured Data */}
      {schemas.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(schemas.length === 1 ? schemas[0] : schemas)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
