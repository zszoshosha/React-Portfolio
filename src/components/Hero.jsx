import React from "react";
import { HiArrowNarrowRight } from "react-icons/hi";

const Hero = () => {
  return (
    <section id="home" className="bg-[#0a192f] w-full min-h-screen px-6 pt-[80px]">
      <div className="flex flex-col justify-center min-h-[calc(100vh-80px)] max-w-[1000px] mx-auto py-16">
        <p className="text-pink-600 text-lg">Hi, my name is</p>
        <h1 className="text-4xl sm:text-7xl font-bold text-[#ccd6f6]">
          Abd Elaziz Magdy
        </h1>
        <h2 className="text-3xl sm:text-6xl font-bold text-[#8892b0]">
          I&apos;m a <span className="text-pink-600">Frontend Developer</span>
        </h2>
        <p className="text-[#a8b2d1] py-6 max-w-[700px] text-lg leading-relaxed">
          Based in Jeddah, Saudi Arabia, I build responsive web interfaces with
          React, Next.js, TypeScript and Tailwind CSS. Since February 2024 I
          have been learning and building independent projects — including a
          food-ordering app with Arabic RTL support and a cabin-booking site —
          and I&apos;m now looking for frontend opportunities where I can keep
          growing.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="text-white group border-2 border-gray-300 px-6 py-3 flex items-center hover:bg-pink-600 hover:border-pink-600 duration-300"
          >
            View my projects
            <HiArrowNarrowRight
              className="ml-3 group-hover:rotate-90 duration-300"
              aria-hidden="true"
            />
          </a>
          <a
            href="#contact"
            className="text-pink-600 border-2 border-pink-600 px-6 py-3 flex items-center hover:bg-pink-600 hover:text-white duration-300"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
