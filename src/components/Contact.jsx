// src/components/ContactSection.jsx
import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import LogoCloud from "../imp/LogoCloud";

const ContactSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted! (Add your backend integration)");
  };

  return (
    <section id="Contact" className="w-full py-16 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center gap-10 relative z-10">
        
        {/* Form Left Side */}
        <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-shadow duration-500">
          <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-md">Get in Touch</h2>
          <p className="text-white/80 mb-6 drop-shadow-sm">Have a project in mind? Let's talk!</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-white/80 mb-1 block">Name</label>
              <input
                type="text"
                required
                className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition duration-300"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="text-white/80 mb-1 block">Email</label>
              <input
                type="email"
                required
                className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition duration-300"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-white/80 mb-1 block">Message</label>
              <textarea
                required
                rows="4"
                className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition duration-300"
                placeholder="Your Message"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-cyan-400/20 hover:bg-cyan-400/40 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-[0_0_20px_rgba(0,255,255,0.6)] transition duration-300"
            >
              Send Message
            </button>
          </form>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-white hover:text-cyan-400 transition"><FaFacebookF /></a>
            <a href="#" className="text-white hover:text-cyan-400 transition"><FaTwitter /></a>
            <a href="#" className="text-white hover:text-cyan-400 transition"><FaLinkedinIn /></a>
            <a href="#" className="text-white hover:text-cyan-400 transition"><FaInstagram /></a>
          </div>
        </div>

        {/* LogoCloud Right Side (floating 3D, no box) */}
        <div className="flex-1 flex justify-center items-center">
          <LogoCloud width={500} height={500} />
        </div>

      </div>

      
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/50 to-black -z-10"></div>
    </section>
  );
};

export default ContactSection;



