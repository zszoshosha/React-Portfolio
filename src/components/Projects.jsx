import React from "react";
import { FaGithub } from "react-icons/fa6";
import { HiOutlineExternalLink } from "react-icons/hi";

const projects = [
  {
    name: "Pizza Palace — Food Ordering",
    description:
      "A full food-ordering web app: browse the menu, search, build a cart and check out with Stripe, then track your order. Built Arabic-first with full RTL support and a Cairo font, with an English locale alongside.",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Prisma", "Stripe"],
    live: "https://food-ordering-app-one-phi.vercel.app/",
    repo: "https://github.com/zszoshosha/food-ordering-app",
  },
  {
    name: "Wild Oasis — Cabin Booking",
    description:
      "A cabin-booking site for a small hotel: explore cabins, check availability, pick dates and manage your reservations after signing in. Data and authentication run through Supabase and NextAuth.",
    stack: ["Next.js", "JavaScript", "Tailwind CSS", "Supabase", "NextAuth"],
    live: "https://wild-oasis-hotel.vercel.app/",
    repo: "https://github.com/zszoshosha/wild-oasis-hotel",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-[#0a192f] w-full text-gray-300 px-6 py-24">
      <div className="flex flex-col justify-center mx-auto max-w-[1000px] w-full">
        <div>
          <h2 className="text-4xl font-bold inline border-b-4 border-pink-600">
            Projects
          </h2>
          <p className="py-4 text-[#a8b2d1]">
            Independent projects I designed and built to learn — both are live,
            and the code is open on GitHub.
          </p>
        </div>
        <div className="grid w-full sm:grid-cols-2 gap-6 py-8">
          {projects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col shadow-md shadow-[#040c16] border border-[#1d2d50] rounded-lg p-6 hover:border-pink-600 duration-300"
            >
              <h3 className="text-2xl font-bold text-[#ccd6f6]">{project.name}</h3>
              <p className="py-4 leading-relaxed text-[#a8b2d1] flex-1">
                {project.description}
              </p>
              <ul className="flex flex-wrap gap-2 pb-6" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="text-sm border border-[#1d2d50] rounded-full px-3 py-1 text-[#ccd6f6]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white border-2 border-pink-600 bg-pink-600 px-4 py-2 flex items-center gap-2 hover:bg-transparent hover:text-pink-600 duration-300"
                >
                  Live demo <HiOutlineExternalLink aria-hidden="true" />
                </a>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-200 border-2 border-gray-500 px-4 py-2 flex items-center gap-2 hover:border-pink-600 hover:text-pink-600 duration-300"
                >
                  <FaGithub aria-hidden="true" /> Source code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
