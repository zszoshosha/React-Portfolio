import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";

const channels = [
  {
    label: "Email",
    value: "zshosha424@gmail.com",
    href: "mailto:zshosha424@gmail.com",
    Icon: HiOutlineMail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/abd-elaziz-magdy-922181239",
    href: "https://www.linkedin.com/in/abd-elaziz-magdy-922181239",
    Icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "github.com/zszoshosha",
    href: "https://github.com/zszoshosha",
    Icon: FaGithub,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="bg-[#0a192f] w-full text-gray-300 px-6 py-24">
      <div className="flex flex-col justify-center mx-auto max-w-[1000px] w-full">
        <div>
          <h2 className="text-4xl font-bold inline border-b-4 border-pink-600">
            Contact
          </h2>
          <p className="py-4 text-[#a8b2d1] max-w-[700px]">
            I&apos;m based in Jeddah, Saudi Arabia, and open to frontend roles
            (remote, Jeddah or Riyadh) and freelance website work. The fastest
            way to reach me is email.
          </p>
        </div>
        <ul className="grid w-full sm:grid-cols-3 gap-4 py-8">
          {channels.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="flex flex-col items-center text-center gap-2 shadow-md shadow-[#040c16] border border-[#1d2d50] rounded-lg p-6 hover:border-pink-600 duration-300 h-full"
              >
                <Icon size={36} className="text-pink-600" aria-hidden="true" />
                <span className="font-bold text-[#ccd6f6]">{label}</span>
                <span className="text-sm break-all text-[#a8b2d1]">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <footer className="max-w-[1000px] mx-auto pt-12 text-center text-sm text-[#8892b0]">
        <p>
          © {new Date().getFullYear()} Abd Elaziz Magdy (Zezo) — Frontend
          Developer, Jeddah, Saudi Arabia. Built with React and Tailwind CSS.
        </p>
      </footer>
    </section>
  );
};

export default Contact;
