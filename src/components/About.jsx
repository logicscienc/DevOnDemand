import React from 'react';

const About = () => {
  return (
    <section className="w-full min-h-screen bg-white flex flex-col items-center justify-center px-6 py-20">
      <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
        Hello
      </h1>

      <p className="text-lg md:text-2xl text-gray-700 max-w-3xl text-center leading-relaxed">
        This is the About section. You can write anything here and it will
        automatically adjust height and stay readable after the Hero animations.
      </p>
    </section>
  );
};

export default About;


