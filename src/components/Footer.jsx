// src/components/Footer.jsx
import React from 'react';
import logo from "../logo/logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="Footer" className="w-full relative  bg-black">
      
      {/* Footer Content */}
      <div className="bg-white/10 backdrop-blur-md py-10 shadow-lg relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo Only */}
          <div className="flex items-center">
            <img src={logo} alt="Logo" className="h-12 scale-[4] origin-left" />
          </div>

          {/* Navigation Links */}
          <div className="flex gap-6 text-white/80 text-sm">
            <a href="#hero" className="hover:text-white transition">Home</a>
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 text-white text-lg">
            <a href="#" className="hover:text-gray-300 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-gray-300 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-gray-300 transition"><FaLinkedinIn /></a>
            <a href="#" className="hover:text-gray-300 transition"><FaInstagram /></a>
          </div>

        </div>

        {/* Sweet Message */}
        <div className="mt-8 text-center text-white/70 text-sm">
          Thanks for scrolling by — wishing you a wonderful day ✨
        </div>

        {/* Copyright */}
        <div className="mt-2 text-center text-white/50 text-xs">
          © {new Date().getFullYear()}. All rights reserved.
        </div>
      </div>

      {/* Soft Gray Glow Under Footer */}
      <div className="absolute bottom-0 left-0 w-full h-5 bg-gradient-to-t from-gray-500/20 to-transparent -z-10"></div>

    </footer>
  );
};

export default Footer;



