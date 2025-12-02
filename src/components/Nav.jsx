import React, { useState, useEffect } from "react";
import logo from "../logo/logo.png";

const Nav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Hero");

  const sections = ["Hero", "About", "Services", "WorkShowcase", "Contact"];

  // Smooth Scroll Handler
  const handleScroll = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Active link on scroll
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
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-md shadow-sm">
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
              className={`cursor-pointer transition opacity-0 animate-fadeSlideUp
              ${activeSection === item ? "text-white font-semibold border-b border-white" : "hover:text-white"}`}
              style={{ animationDelay: `${i * 0.15 + 0.5}s` }}
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden text-gray-200 text-3xl"
          onClick={() => setMobileOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Slide Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white/20 backdrop-blur-xl z-50 shadow-xl transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          className="text-gray-200 text-3xl absolute top-4 right-4"
          onClick={() => setMobileOpen(false)}
        >
          ×
        </button>

        {/* Mobile Nav Items */}
        <ul className="flex flex-col items-start gap-6 mt-20 ml-6 text-gray-100 text-lg">
          {sections.map((item, i) => (
            <li
              key={i}
              onClick={() => handleScroll(item)}
              className={`cursor-pointer transition ${
                activeSection === item
                  ? "text-white font-semibold border-b border-white"
                  : "hover:text-white"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Nav;


