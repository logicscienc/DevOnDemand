import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import unsplash1 from "../assets/unsplash-01.jpg";
import unsplash2 from "../assets/unsplash-02.jpg";
import unsplash3 from "../assets/unsplash-03.jpg";
import unsplash4 from "../assets/unsplash-04.jpg";
import About from "./About";

gsap.registerPlugin(ScrollTrigger);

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

export default function Hero() {
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const textsRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // RESET positions
    imagesRef.current.forEach((el, i) => {
      gsap.set(el, { xPercent: i === 0 ? 0 : 100 });
    });
    textsRef.current.forEach((el, i) => {
      gsap.set(el, { autoAlpha: i === 0 ? 1 : 0 });
    });

const totalTransitions = content.length - 1; // 3
const durationPerTransition = 1; // match GSAP duration
const endDistance = window.innerHeight * totalTransitions * durationPerTransition;






const tl = gsap.timeline({
  scrollTrigger: {
    trigger: containerRef.current,
    start: "top top",
    end: endDistance,
    scrub: window.innerWidth < 768 ? 0.5 : 1,
    pin: true,
    anticipatePin: 1,
  },
});

for (let i = 1; i < content.length; i++) {
  tl.to(imagesRef.current[i], {
    xPercent: 0,
    ease: "none",
    duration: 2.3,  
  }, "+=0");

  tl.to(textsRef.current[i - 1], {
    autoAlpha: 0,
    y: -20,
    duration: 0.5,
    ease: "power1.out",
  }, "<");

  tl.to(textsRef.current[i], {
    autoAlpha: 1,
    y: 0,
    duration: 0.5,
    ease: "power1.out",
  }, "<0.1");
}


    return () => {
      tl.kill();
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
    };
  }, []);

  return (
    <>
    <section
      ref={containerRef}
      className="relative w-full min-h-screen md:h-screen overflow-hidden"
    >
      {/* IMAGE BACKGROUNDS */}
      {content.map((item, i) => (
        <div
          key={i}
          ref={(el) => (imagesRef.current[i] = el)}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${item.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            willChange: "transform",
            zIndex: i,
          }}
        />
      ))}

      {/* GLASSMORPHIC OVERLAY */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-[50]" />

      {/* TEXT LAYERS */}
      {content.map((item, i) => (
        <div
          key={i}
          ref={(el) => (textsRef.current[i] = el)}
          className="absolute inset-0 z-[60] flex flex-col items-center justify-center text-center px-6"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white drop-shadow-lg max-w-4xl">
            {item.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg md:text-2xl text-gray-200 max-w-2xl">
            {item.desc}
          </p>
          <button className="mt-6 px-6 sm:px-8 py-2 sm:py-3 border border-white/60 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white">
            Get In Touch
          </button>
        </div>
      ))}
    </section>
 
 <div className="h-[300vh]"></div> 
     <About/>

    </>
  );
}   
                         








