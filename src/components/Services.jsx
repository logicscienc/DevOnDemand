import React from "react";
import { motion } from "framer-motion";

import amazonaws from "../assets/amazonaws.svg";
import android from "../assets/android.svg";
import appstore from "../assets/appstore.svg";
import googlecloud from "../assets/googlecloud.svg";

const services = [
  {
    img: googlecloud,
    title: "Google Cloud",
    caption: "Scalable & secure cloud solutions",
  },
  {
    img: android,
    title: "Android Apps",
    caption: "Modern and user-friendly Android experiences",
  },
  {
    img: appstore,
    title: "iOS Apps",
    caption: "Beautifully crafted iOS applications",
  },
  {
    img: amazonaws,
    title: "AWS Services",
    caption: "Cloud architecture & DevOps automation",
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Services = () => {
  return (
    <section id="Services" className="w-full py-24 px-6 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Services
        </h2>
        <p className="text-white/70 max-w-2xl mx-auto">
          High-performance cloud, app, and mobile development services crafted
          for modern businesses.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 place-items-center">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={cardVariant}
            className="w-full flex flex-col items-center"
          >
            {/* Card Container */}
            <div className="relative w-full h-64 [perspective:1200px] group">
              {/* Rotating Card */}
              <div className="
                relative w-full h-full 
                transition-all duration-700 
                [transform-style:preserve-3d] 
                group-hover:[transform:rotateY(180deg)] 
                rounded-2xl 
                bg-white/10 backdrop-blur-lg 
                border border-white/20 
                shadow-xl 
                cursor-pointer 
                group-hover:shadow-2xl 
                group-hover:shadow-white/20 
                group-hover:border-white/30
              ">

                {/* FRONT SIDE */}
                <div className="absolute inset-0 flex items-center justify-center p-6 [backface-visibility:hidden]">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-24 h-24 opacity-90 transition duration-300 group-hover:scale-110"
                  />
                </div>

                {/* BACK SIDE */}
                <div className="absolute inset-0 flex items-center justify-center p-6 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <h3 className="text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Caption */}
            <p className="text-white/60 text-center mt-4 max-w-xs text-sm">
              {service.caption}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;


