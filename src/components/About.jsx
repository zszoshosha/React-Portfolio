import React from "react";

const About = () => {
  return (
    <section id="about" className="w-full bg-[#0a192f] text-gray-300 px-6 py-24">
      <div className="flex flex-col justify-center items-center w-full max-w-[1000px] mx-auto">
        <div className="grid w-full grid-cols-2 gap-8">
          <div className="sm:text-right pb-8">
            <h2 className="text-4xl font-bold inline border-b-4 border-pink-600">
              About
            </h2>
          </div>
          <div />
        </div>
        <div className="grid w-full sm:grid-cols-2 gap-8">
          <div className="sm:text-right text-3xl sm:text-4xl font-bold text-[#ccd6f6]">
            <p>Hi, I&apos;m Zezo — nice to meet you. Please take a look around.</p>
          </div>
          <div className="space-y-4 leading-relaxed text-[#a8b2d1]">
            <p>
              I&apos;m Abd Elaziz Magdy, a frontend developer based in Jeddah,
              Saudi Arabia. My focus is building clean, responsive interfaces
              with React, Next.js, TypeScript and Tailwind CSS, including
              Arabic RTL layouts.
            </p>
            <p>
              Since February 2024 I&apos;ve been learning by building
              independent projects end to end — from the UI down to the data
              layer through Next.js with Prisma and Supabase. That project
              work is my experience so far, and each project below is live and
              open on GitHub so you can see exactly what I can build.
            </p>
            <p>
              I&apos;m open to frontend roles — remote, or in Jeddah or Riyadh —
              and to freelance work building websites and web interfaces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
