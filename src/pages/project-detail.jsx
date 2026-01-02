import React, { useEffect } from "react";
import { useAnimation, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useParams, useNavigate, Link } from "react-router-dom";

import SEO from "../components/seo";
import { projectDetails } from "../work/project-details";
import { createProjectSchema } from "../utils/structuredData";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectDetails[parseInt(id)];

  const ctrls = useAnimation();

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      ctrls.start("visible");
    }
    if (!inView) {
      ctrls.start("hidden");
    }
  }, [ctrls, inView]);

  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, []);

  const bodyAnimation = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const childAnimation = {
    hidden: {
      opacity: 0,
      y: `2em`,
    },
    visible: {
      opacity: 1,
      y: `0em`,
      transition: {
        duration: 1.3,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    },
  };

  // If project not found, redirect to home
  if (!project) {
    navigate("/");
    return null;
  }

  return (
    <motion.section className="min-h-screen flex flex-col pt-[100px] lg:pt-32 items-center pb-20">
      <SEO
        title={project.title}
        description={
          project.description ||
          `${project.title} - Brand and product designer project by Babatunde Yusuf`
        }
        url={`https://bafrekauiux.studio21.studio/project/${id}`}
        image={project.img}
        type="article"
        schemas={[createProjectSchema({ ...project, id })]}
      />
      <motion.div
        className="flex flex-col gap-[60px] w-[92%] max-w-[1200px]"
        ref={ref}
        aria-hidden="true"
        initial="hidden"
        animate={ctrls}
        variants={bodyAnimation}
      >
        {/* Back Button */}
        <motion.div variants={childAnimation}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[14px] md:text-[16px] text-gray-600 hover:text-black transition-colors duration-300"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to work
          </Link>
        </motion.div>

        {/* Project Title */}
        <motion.h1
          className="font-bold text-[36px] leading-[43.2px] md:leading-[57.6px] tracking-[0.2px] text-black md:text-[48px] lg:text-[72px] lg:leading-[86.4px]"
          variants={childAnimation}
        >
          {project.title}
        </motion.h1>

        {/* Hero Image/Video */}
        <motion.div
          className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100"
          variants={childAnimation}
        >
          {project.video ? (
            <video
              src={project.img}
              autoPlay
              loop
              muted
              playsInline
              className="object-cover w-full h-full"
            />
          ) : (
            <img
              src={project.img}
              alt={project.title}
              className="object-cover w-full h-full"
            />
          )}
        </motion.div>

        {/* Project Info */}
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12"
          variants={childAnimation}
        >
          <div className="flex flex-col gap-3">
            <h3 className="text-[14px] md:text-[16px] text-gray-500 uppercase tracking-wider">
              Role
            </h3>
            <p className="text-[16px] md:text-[18px] text-black">
              {project.role || "Brand & Product Designer"}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[14px] md:text-[16px] text-gray-500 uppercase tracking-wider">
              Year
            </h3>
            <p className="text-[16px] md:text-[18px] text-black">
              {project.year || "2025"}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[14px] md:text-[16px] text-gray-500 uppercase tracking-wider">
              Client
            </h3>
            <p className="text-[16px] md:text-[18px] text-black">
              {project.client || project.title}
            </p>
          </div>
        </motion.div>

        {/* Project Info II */}
        <motion.div
          className="grid grid-cols-1 gap-8 lg:gap-12"
          variants={childAnimation}
        >
          <div className="flex flex-col gap-3">
            <p className="text-[16px] md:text-[18px] text-black">
              {project.tagline}
            </p>
          </div>
        </motion.div>

        {/* Project Description */}
        <motion.div className="flex flex-col gap-6" variants={childAnimation}>
          <h2 className="text-[24px] md:text-[32px] font-bold">
            About the Project
          </h2>
          <div className="text-[16px] md:text-[18px] leading-[1.7] text-gray-700 space-y-4">
            <p>{project.description}</p>
            <p>{project.descriptionII}</p>
          </div>
        </motion.div>

        {/* Technologies/Tools Used */}
        {project.technologies && project.technologies.length > 0 && (
          <motion.div className="flex flex-col gap-6" variants={childAnimation}>
            <h2 className="text-[24px] md:text-[32px] font-bold">
              Tools & Technologies
            </h2>
            <div className="flex flex-wrap gap-[10px] text-[14px] md:text-[16px] font-light">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {project.images && project.images.length > 0 && (
          <motion.div
            className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7"
            variants={childAnimation}
          >
            {project.images.map((image, index) => (
              <div
                key={index}
                className={[
                  "w-full rounded-2xl overflow-hidden bg-gray-100",
                  image.layout === "grid" && "",
                  image.layout === "landscape" && "md:col-span-2",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <img
                  src={image.src}
                  alt={`${project.title} ${index + 1}`}
                  className="object-cover w-full h-full\"
                />
              </div>
            ))}
          </motion.div>
        )}

        {/* Project Description Conclusion */}
        <motion.div className="flex flex-col gap-6" variants={childAnimation}>
          <h2 className="text-[24px] md:text-[32px] font-bold">Conclusion</h2>
          <div className="text-[16px] md:text-[18px] leading-[1.7] text-gray-700 space-y-4">
            <p>{project.conclusion}</p>
          </div>
        </motion.div>

        {/* External Link */}
        {project.link && project.available && (
          <motion.div variants={childAnimation}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black text-white py-4 px-8 rounded-full text-[16px] font-medium hover:bg-gray-800 transition-colors duration-300"
            >
              Visit Project
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 15L15 5M15 5H8M15 5V12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </motion.div>
        )}
      </motion.div>
    </motion.section>
  );
};

export default ProjectDetail;
