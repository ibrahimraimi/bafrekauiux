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
            I'm Babatunde Yusuf, a product designer in Lagos, Nigeria.
            Passionate about creating user-friendly & visually appealing design.
            I'm a passionate and innovative product designer with a flair for
            creating exceptional user experiences and a knack for turning ideas
            into reality using the power of no-code solutions.
          </p>
        </motion.div>

        {/* Profile Image */}
        {/* <motion.div variants={childAnimation}>
          <img
            src="/images/bafrekauiux.avif"
            alt="Babatunde Yusuf - Brand and Product Designer"
            className="w-full max-w-[300px] rounded-xl object-cover"
          />
        </motion.div> */}

        {/* Bio Section */}
        <motion.div
          className="flex flex-col w-full gap-8"
          variants={childAnimation}
        >
          <h2 className="text-[24px] md:text-[32px] font-bold">Background</h2>
          <div className="text-[16px] md:text-[18px] leading-[1.7] text-gray-700 space-y-4">
            <p>
              With a background in product design, I thrive on crafting digital
              experiences that seamlessly blend aesthetics, functionality, and
              user-centered design principles. My journey in the world of design
              has equipped me with a keen eye for detail, a deep understanding
              of user behavior, and the ability to transform complex concepts
              into intuitive, visually appealing products.
            </p>
            <p>
              What sets me apart is my expertise in no-code development. I
              believe that technology should be accessible to all, regardless of
              technical expertise. By harnessing the potential of no-code tools,
              I bridge the gap between design and implementation, bringing
              concepts to life without the need for traditional coding. My
              proficiency in various no-code platforms empowers me to rapidly
              prototype, iterate, and build functional applications that
              resonate with users.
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
            <span className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]">
              Web3 Design
            </span>
            <span className="bg-[#e8e5e480] rounded-full py-[8px] px-[16px]">
              No-Code Development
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
                  Pickgo Courier App
                </h3>
                <span className="text-[14px] md:text-[16px] text-gray-600">
                  UIUX Designer · Remote · May 2025 - Present
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-[18px] md:text-[20px] font-semibold">
                  Ubiti Fiat App
                </h3>
                <span className="text-[14px] md:text-[16px] text-gray-600">
                  UIUX Designer · Remote · April 2025 - Present
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-[18px] md:text-[20px] font-semibold">
                  Puxpay Fiat App
                </h3>
                <span className="text-[14px] md:text-[16px] text-gray-600">
                  UIUX Designer · Remote · April 2025 - Present
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-[18px] md:text-[20px] font-semibold">
                  Pgold Fintech App
                </h3>
                <span className="text-[14px] md:text-[16px] text-gray-600">
                  UIUX Designer · Remote · Dec 2024 - March 2025
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-[18px] md:text-[20px] font-semibold">
                  Cabz UK Ride Service App
                </h3>
                <span className="text-[14px] md:text-[16px] text-gray-600">
                  UIUX Designer · Remote · Dec 2024 - February 2025
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default About;
