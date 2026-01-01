import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAnimation, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SEO from "../components/seo";

const NotFound = () => {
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

  return (
    <motion.section className="min-h-screen flex flex-col pt-[120px] lg:pt-40 items-center justify-center pb-20">
      <SEO
        title="404 - Page Not Found"
        description="The page you're looking for doesn't exist. Return to Babatunde Yusuf's portfolio homepage."
        url="https://bafrekauiux.studio21.studio/404"
      />
      <motion.div
        className="flex items-center flex-col justify-center gap-[40px] w-[90%] max-w-[700px] text-center"
        ref={ref}
        aria-hidden="true"
        initial="hidden"
        animate={ctrls}
        variants={bodyAnimation}
      >
        {/* 404 Number */}
        <motion.div
          className="text-[120px] md:text-[160px] lg:text-[200px] font-bold leading-none text-gray-200"
          variants={childAnimation}
        >
          404
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="font-bold text-[36px] leading-[43.2px] md:leading-[57.6px] tracking-[0.2px] text-black md:text-[48px] lg:text-[64px] lg:leading-[76.8px]"
          variants={childAnimation}
        >
          Page Not Found
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-[16px] md:text-[18px] leading-[1.6] text-gray-700 max-w-[500px]"
          variants={childAnimation}
        >
          Sorry, the page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </motion.p>

        {/* Back to Home Button */}
        <motion.div variants={childAnimation}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-black text-white py-4 px-8 rounded-full text-[16px] font-medium hover:bg-gray-800 transition-colors duration-300"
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
            Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default NotFound;
