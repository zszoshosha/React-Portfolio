import React, { useState } from "react";
import { FaBars, FaGithub, FaLinkedin } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abd-elaziz-magdy-922181239",
    className: "bg-blue-600",
    Icon: FaLinkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/zszoshosha",
    className: "bg-[#333333]",
    Icon: FaGithub,
  },
  {
    label: "Email",
    href: "mailto:zshosha424@gmail.com",
    className: "bg-[#6fc2be]",
    Icon: HiOutlineMail,
  },
];

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const toggleNav = () => setNav(!nav);

  return (
    <header className="fixed top-0 z-50 w-full h-[80px] flex justify-between items-center px-4 sm:px-8 bg-[#0a192f]/95 text-gray-300">
      <a href="#home" className="text-2xl font-bold text-[#ccd6f6]">
        Zezo<span className="text-pink-600">.</span>
      </a>

      {/* desktop menu */}
      <nav aria-label="Primary">
        <ul className="hidden md:flex text-lg font-bold">
          {links.map(({ label, href }) => (
            <li key={href} className="px-4 hover:text-pink-600">
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* hamburger */}
      <button
        type="button"
        onClick={toggleNav}
        aria-label={nav ? "Close menu" : "Open menu"}
        aria-expanded={nav}
        className="md:hidden z-10 cursor-pointer text-3xl hover:text-pink-600"
      >
        {!nav ? <FaBars /> : <FaTimes />}
      </button>

      {/* mobile menu */}
      {nav && (
        <div className="absolute flex flex-col top-0 left-0 bg-[#0a192f] w-full h-screen justify-center items-center">
          <ul className="text-3xl font-bold text-center">
            {links.map(({ label, href }) => (
              <li key={href} className="py-6 hover:text-pink-600">
                <a href={href} onClick={toggleNav}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* social links rail */}
      <div className="hidden lg:flex fixed flex-col left-0 top-[35%]">
        <ul>
          {socials.map(({ label, href, className, Icon }) => (
            <li
              key={label}
              className="flex w-[160px] h-[50px] justify-between items-center ml-[-100px] hover:ml-[4px] duration-300"
            >
              <a
                className={`rounded-r-lg flex justify-evenly items-center w-full h-full text-gray-100 ${className}`}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
              >
                <span className="text-lg font-bold">{label}</span>
                <Icon size={28} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
