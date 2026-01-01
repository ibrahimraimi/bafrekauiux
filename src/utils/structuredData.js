// Structured Data (JSON-LD) schemas for SEO

const siteUrl = "https://bafrekauiux.studio21.studio";

// Person Schema - Babatunde Yusuf
export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Babatunde Yusuf",
  jobTitle: "Brand & Product Designer",
  description: "Brand and product designer working with clients globally",
  url: siteUrl,
  sameAs: [
    "https://twitter.com/bafrekauiux",
    "https://instagram.com/bafrekauiux",
    "https://www.linkedin.com/in/babatunde-yusuf-bafreka-the-product-designer-uiux-435b982a2/",
    "https://dribbble.com/bafrekauiux",
  ],
  knowsAbout: [
    "Brand Design",
    "Product Design",
    "Design Systems",
    "UI/UX Design",
    "Visual Identity",
    "Art Direction",
  ],
};

// WebSite Schema
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Babatunde Yusuf Portfolio",
  description: "Portfolio of brand and product designer Babatunde Yusuf",
  url: siteUrl,
  author: {
    "@type": "Person",
    name: "Babatunde Yusuf",
  },
  inLanguage: "en-US",
};

// Creative Work Schema for Projects
export const createProjectSchema = (project) => {
  if (!project) return null;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description:
      project.description || `${project.title} project by Babatunde Yusuf`,
    image: project.img,
    creator: {
      "@type": "Person",
      name: "Babatunde Yusuf",
    },
    datePublished: project.year || new Date().getFullYear().toString(),
    url: `${siteUrl}/project/${project.id}`,
  };
};

// Helper function to combine schemas
export const combineSchemas = (...schemas) => {
  return schemas.filter(Boolean);
};
