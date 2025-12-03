import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import unsplash1 from "../assets/unsplash-01.jpg";
import unsplash2 from "../assets/unsplash-02.jpg";
import unsplash3 from "../assets/unsplash-03.jpg";
import unsplash4 from "../assets/unsplash-04.jpg";

const content = [
  {
    img: unsplash1,
    title: "Creative Digital Solutions",
    desc: "We help brands grow with design, strategy & technology.",
  },
  {
    img: unsplash2,
    title: "Modern Web Experiences",
    desc: "Delivering smooth, fast & responsive interfaces.",
  },
  {
    img: unsplash3,
    title: "Pixel-Perfect Development",
    desc: "We turn ideas into clean, functional digital products.",
  },
  {
    img: unsplash4,
    title: "Where Ideas Become Reality",
    desc: "Let’s build something extraordinary together.",
  },
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % content.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="Hero" className="relative w-full h-screen overflow-hidden">
      {/* Background Image with fade animation */}
      <AnimatePresence>
        <motion.div
          key={content[currentIndex].img}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${content[currentIndex].img})`,
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </motion.div>
      </AnimatePresence>

      {/* Glassmorphism Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.7 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-10 max-w-3xl text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {content[currentIndex].title}
            </h1>

            <p className="text-lg md:text-2xl text-white/80 mb-6">
              {content[currentIndex].desc}
            </p>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
               onClick={() => {
    document.getElementById("Contact")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
              className="mt-2 px-6 sm:px-8 py-2 sm:py-3 border border-white/60 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition"
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Hero;



 
  
                         








