import React, { useEffect } from "react";
import { useAnimation, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SEO from "../components/seo";
import { personSchema } from "../utils/structuredData";

const About = () => {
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
    <motion.section className="min-h-screen flex flex-col pt-[120px] lg:pt-40 items-center justify-start pb-20">
      <SEO
        title="About"
        description="Learn about Babatunde Yusuf, brand and product designer with over a decade of experience creating cohesive visual identities for clients globally."
        url="https://bafrekauiux.studio21.studio/about"
        schemas={[personSchema]}
      />
      <motion.div
        className="flex items-center flex-col justify-center gap-[60px] w-[90%] max-w-[900px]"
        ref={ref}
        aria-hidden="true"
        initial="hidden"
        animate={ctrls}
        variants={bodyAnimation}
      >
        {/* Heading */}
        <motion.div className="flex flex-col gap-6" variants={childAnimation}>
          <h1 className="font-bold text-[36px] leading-[43.2px] md:leading-[57.6px] tracking-[0.2px] text-black md:text-[48px] lg:text-[72px] lg:leading-[86.4px]">
            About Me
          </h1>
          <p className="text-[16px] md:text-[18px] lg:text-[20px] leading-[1.6] text-gray-700">
            I'm Babatunde Yusuf, a brand and product designer dedicated to
            creating meaningful visual experiences. With a passion for clean
            aesthetics and thoughtful design, I help clients globally bring
            their visions to life.
          </p>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          className="flex flex-col w-full gap-8"
          variants={childAnimation}
        >
          <h2 className="text-[24px] md:text-[32px] font-bold">Background</h2>
          <div className="text-[16px] md:text-[18px] leading-[1.7] text-gray-700 space-y-4">
            <p>
              With over a decade of experience in brand and graphic design, I
              specialize in creating cohesive visual identities that resonate
              with audiences and stand the test of time.
            </p>
            <p>
              My approach combines strategic thinking with creative execution,
              ensuring every project not only looks beautiful but also serves
              its intended purpose effectively.
            </p>
          </div>
        </motion.div>

        {/* Expertise Pills */}
        <motion.div
          className="flex flex-col w-full gap-6"
          variants={childAnimation}
        >
          <h2 className="text-[24px] md:text-[32px] font-bold">Expertise</h2>
          <div className="flex flex-wrap gap-[10px] text-[14px] md:text-[16px] font-light">
            <span className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]">
              Branding
            </span>
            <span className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]">
              Product Design
            </span>
            <span className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]">
              Design Systems
            </span>
            <span className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]">
              UI/UX Design
            </span>
            <span className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]">
              Visual Identity
            </span>
            <span className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]">
              Art Direction
            </span>
          </div>
        </motion.div>

        {/* Design Philosophy */}
        <motion.div
          className="flex flex-col w-full gap-6"
          variants={childAnimation}
        >
          <h2 className="text-[24px] md:text-[32px] font-bold">
            Design Philosophy
          </h2>
          <div className="text-[16px] md:text-[18px] leading-[1.7] text-gray-700 space-y-4">
            <p>
              I believe great design is invisible—it enhances experience without
              calling attention to itself. Every element should have a purpose,
              every color should tell a story, and every interaction should feel
              natural.
            </p>
            <p>
              My work is guided by three principles: clarity, functionality, and
              timelessness. I strive to create designs that are not only
              visually striking but also intuitive and enduring.
            </p>
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          className="flex flex-col w-full gap-8"
          variants={childAnimation}
        >
          <h2 className="text-[24px] md:text-[32px] font-bold">Experience</h2>
          <div className="space-y-8">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-[18px] md:text-[20px] font-semibold">
                  Independent Designer
                </h3>
                <span className="text-[14px] md:text-[16px] text-gray-600">
                  2018 - Present
                </span>
              </div>
              <p className="text-[16px] text-gray-700 leading-[1.6]">
                Working with clients globally on brand identity, product design,
                and design systems.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-[18px] md:text-[20px] font-semibold">
                  Senior Brand Designer
                </h3>
                <span className="text-[14px] md:text-[16px] text-gray-600">
                  2015 - 2018
                </span>
              </div>
              <p className="text-[16px] text-gray-700 leading-[1.6]">
                Led brand design initiatives for high-profile clients across
                fashion, technology, and lifestyle sectors.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-[18px] md:text-[20px] font-semibold">
                  Product Designer
                </h3>
                <span className="text-[14px] md:text-[16px] text-gray-600">
                  2012 - 2015
                </span>
              </div>
              <p className="text-[16px] text-gray-700 leading-[1.6]">
                Created visual content and brand materials for diverse clients
                in agency environment.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default About;
