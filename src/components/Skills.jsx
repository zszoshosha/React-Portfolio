import React from "react";
import {
  SiCss3,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { label: "React", Icon: SiReact, color: "#61dafb" },
  { label: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
  { label: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { label: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
  { label: "HTML5", Icon: SiHtml5, color: "#e34f26" },
  { label: "CSS3", Icon: SiCss3, color: "#1572b6" },
  { label: "Git & GitHub", Icon: SiGit, color: "#f05032" },
];

// Used inside my Next.js projects for data, auth and payments —
// supporting tools, not a backend specialism.
const alsoUsed = ["Prisma", "Supabase", "NextAuth", "Stripe", "Arabic RTL layouts"];

const Skills = () => {
  return (
    <section id="skills" className="bg-[#0a192f] w-full text-gray-300 px-6 py-24">
      <div className="flex flex-col justify-center mx-auto max-w-[1000px] w-full">
        <div>
          <h2 className="text-4xl font-bold inline border-b-4 border-pink-600">
            Skills
          </h2>
          <p className="py-4 text-[#a8b2d1]">
            The technologies I build with, learned through independent projects
            since February 2024.
          </p>
        </div>
        <div className="grid w-full grid-cols-2 sm:grid-cols-4 gap-4 text-center py-8">
          {skills.map(({ label, Icon, color }) => (
            <div
              key={label}
              className="shadow-md shadow-[#040c16] hover:scale-105 duration-300 py-6 px-2"
            >
              <Icon
                className="mx-auto"
                size={64}
                style={{ color }}
                aria-hidden="true"
              />
              <p className="mt-4 font-semibold">{label}</p>
            </div>
          ))}
        </div>
        <p className="text-[#a8b2d1]">
          Also used inside my Next.js projects:{" "}
          {alsoUsed.map((item, index) => (
            <span key={item}>
              <span className="text-[#ccd6f6] font-semibold">{item}</span>
              {index < alsoUsed.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Skills;
