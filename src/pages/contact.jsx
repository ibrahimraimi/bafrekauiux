import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import useWeb3Forms from "@web3forms/react";
import { useAnimation, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import SEO from "../components/seo";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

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
        staggerChildren: 0.15,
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

  const { submit: onSubmit, data } = useWeb3Forms({
    access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
    settings: {
      from_name: "Portfolio Contact Form",
      subject: "New Contact Message from Babatunde Yusuf Portfolio",
    },
    onSuccess: () => {
      reset();
    },
  });

  return (
    <motion.section className="min-h-screen flex flex-col pt-[120px] lg:pt-40 items-center justify-start pb-20">
      <SEO
        title="Contact"
        description="Get in touch with Babatunde Yusuf for your next design project. Let's work together to create something amazing."
        url="https://bafrekauiux.studio21.studio/contact"
      />
      <motion.div
        className="flex items-center flex-col justify-center gap-[60px] w-[90%] max-w-[700px]"
        ref={ref}
        initial="hidden"
        animate={ctrls}
        variants={bodyAnimation}
      >
        {/* Heading */}
        <motion.div
          className="flex flex-col gap-6 text-center"
          variants={childAnimation}
        >
          <h1 className="font-bold text-[36px] leading-[43.2px] md:leading-[57.6px] tracking-[0.2px] text-black md:text-[48px] lg:text-[64px] lg:leading-[76.8px]">
            Let's work together
          </h1>
          <p className="text-[16px] md:text-[18px] leading-[1.6] text-gray-700">
            Have a project in mind? I'd love to hear from you. Send me a message
            and I'll get back to you as soon as possible.
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="flex flex-col w-full gap-4 text-center"
          variants={childAnimation}
        >
          <a
            href="mailto:yusuftunde112@gmail.com"
            className="text-[18px] md:text-[20px] text-black hover:text-gray-600 transition-colors duration-300"
          >
            yusuftunde112@gmail.com
          </a>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] md:text-[16px] text-gray-600 hover:text-black transition-colors duration-300"
            >
              Twitter
            </a>
            <span className="text-gray-400">•</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] md:text-[16px] text-gray-600 hover:text-black transition-colors duration-300"
            >
              Instagram
            </a>
            <span className="text-gray-400">•</span>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] md:text-[16px] text-gray-600 hover:text-black transition-colors duration-300"
            >
              LinkedIn
            </a>
            <span className="text-gray-400">•</span>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] md:text-[16px] text-gray-600 hover:text-black transition-colors duration-300"
            >
              Dribbble
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          className="flex flex-col w-full gap-6"
          variants={childAnimation}
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-[14px] text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              {...register("name", { required: "Name is required" })}
              className={`px-4 py-3 bg-white border ${
                errors.name ? "border-red-500" : "border-gray-200"
              } rounded-lg text-[16px] focus:outline-none focus:border-black transition-colors duration-300`}
              placeholder="Your name"
            />
            {errors.name && (
              <span className="text-[12px] text-red-500">
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[14px] text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Email is invalid",
                },
              })}
              className={`px-4 py-3 bg-white border ${
                errors.email ? "border-red-500" : "border-gray-200"
              } rounded-lg text-[16px] focus:outline-none focus:border-black transition-colors duration-300`}
              placeholder="your@email.com"
            />
            {errors.email && (
              <span className="text-[12px] text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[14px] text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              rows="6"
              {...register("message", { required: "Message is required" })}
              className={`px-4 py-3 bg-white border ${
                errors.message ? "border-red-500" : "border-gray-200"
              } rounded-lg text-[16px] focus:outline-none focus:border-black transition-colors duration-300 resize-none`}
              placeholder="Tell me about your project..."
            />
            {errors.message && (
              <span className="text-[12px] text-red-500">
                {errors.message.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`bg-black text-white py-4 px-8 rounded-full text-[16px] font-medium hover:bg-gray-800 transition-colors duration-300 self-start ${
              isSubmitting ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>

          {isSubmitting && (
            <div className="text-[14px] text-gray-600 bg-gray-50 py-3 px-4 rounded-lg flex items-center gap-2">
              <svg
                className="w-5 h-5 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Sending your message...
            </div>
          )}

          {data?.success && (
            <div className="text-[14px] text-green-600 bg-green-50 py-3 px-4 rounded-lg">
              Thank you! Your message has been sent successfully.
            </div>
          )}

          {data?.error && (
            <div className="text-[14px] text-red-600 bg-red-50 py-3 px-4 rounded-lg">
              {data.message || "Something went wrong. Please try again."}
            </div>
          )}
        </motion.form>
      </motion.div>
    </motion.section>
  );
};

export default Contact;
