import React from "react";
import Hero from "../hero/hero";
import Work from "../work/work";
import Contact from "../contact/contact";
import SEO from "../components/seo";
import { websiteSchema, personSchema } from "../utils/structuredData";

const Home = () => {
  return (
    <>
      <SEO
        title="Babatunde Yusuf - Brand & product Designer"
        description="Brand and product designer working with clients globally. Specializing in branding, product design, and design systems."
        url="https://bafrekauiux.studio21.studio"
        schemas={[websiteSchema, personSchema]}
      />
      <Hero />
      <Work />
      <Contact />
    </>
  );
};

export default Home;
