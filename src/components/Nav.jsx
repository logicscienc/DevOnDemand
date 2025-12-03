import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../logo/logo.png";

const Nav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Hero");

  const sections = ["Hero", "Services", "Contact", "Footer"];

  // Smooth Scroll Handler
  const handleScroll = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Active link tracking
  useEffect(() => {
    const handleActive = () => {
      sections.forEach((sec) => {
        const element = document.getElementById(sec);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sec);
          }
        }
      });
    };

    window.addEventListener("scroll", handleActive);
    return () => window.removeEventListener("scroll", handleActive);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-lg shadow-md border-b border-white/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* Logo */}
        <div className="flex items-center gap-2 opacity-0 animate-fadeSlideDown">
          <img src={logo} alt="Logo" className="h-12 scale-[4] origin-left" />
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 text-gray-200">
          {sections.map((item, i) => (
            <li
              key={i}
              onClick={() => handleScroll(item)}
              className={`cursor-pointer transition opacity-0 animate-fadeSlideUp ${
                activeSection === item
                  ? "text-white font-semibold border-b border-white"
                  : "hover:text-white"
              }`}
              style={{ animationDelay: `${i * 0.15 + 0.5}s` }}
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        {!mobileOpen && (
          <button
            className="md:hidden text-gray-200 text-3xl"
            onClick={() => setMobileOpen(true)}
          >
            ☰
          </button>
        )}
      </div>

      {/* Dark Overlay with stronger visibility */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed top-0 left-0 w-full h-full bg-black/70 backdrop-blur-sm z-40"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Slide Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobileMenu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            drag="x"
            dragConstraints={{ left: 0, right: 300 }}
            dragElastic={0.2}
            onDragEnd={(e, info) => {
              if (info.offset.x > 80) setMobileOpen(false);
            }}
          className="absolute right-0 mt-2 w-48 rounded-xl bg-white/30 backdrop-blur-2xl shadow-2xl border border-white/40">
          
            {/* Close Button */}
            <button
              className="text-gray-800 text-3xl absolute top-4 right-4"
              onClick={() => setMobileOpen(false)}
            >
              ×
            </button>

            {/* Animated Nav Items */}
            <ul className="flex flex-col items-start gap-6 mt-20 text-gray-900 text-lg font-medium">
              {sections.map((item, i) => (
                <motion.li
                  key={i}
                  onClick={() => handleScroll(item)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`cursor-pointer transition ${
                    activeSection === item
                      ? "text-black font-semibold border-b border-black"
                      : "hover:text-black/80"
                  }`}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Nav;




