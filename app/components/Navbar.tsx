"use client";
import React, { useCallback, useEffect, useState } from "react";
import { HiMenuAlt2 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

import cn from "classnames";

type Props = {};

const Navbar = (props: Props) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setActiveSection("home");
  }, []);

  const scrollSection = useCallback((sectionId: string) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, []);
  return (
    <div className="fixed top-12 right-6 mx-auto flex flex-col gap-2.5 items-end z-50">
      <button className="bg-background  card card-shadow p-2 md:hidden rounded">
        {!isOpen ? (
          <HiMenuAlt2
            onClick={() => setIsOpen(!isOpen)}
            className="text-3xl text-foreground"
          />
        ) : (
          <IoClose
            onClick={() => setIsOpen(!isOpen)}
            className="text-3xl text-foreground"
          />
        )}
      </button>
      <nav
        className={cn(
          "bg-background fixed top-28 card-shadow p-3 rounded duration-300 ease-in-out md:hidden",
          {
            " translate-0": isOpen,
            " translate-x-40": !isOpen,
          }
        )}
      >
        <ul className="flex gap-1 flex-col">
          <li>
            <div
              onClick={() => {
                setActiveSection("home");
                scrollSection("home");
                setIsOpen(false);
              }}
              className={cn(
                "rounded p-1 hover:bg-primary hover:text-white transition-colors duration-300",
                {
                  "bg-primary text-white": activeSection === "home",
                }
              )}
            >
              Home
            </div>
          </li>
          <li>
            <div
              onClick={() => {
                setActiveSection("skills");
                scrollSection("skills");
                setIsOpen(false);
              }}
              className={cn(
                "rounded p-1 hover:bg-primary hover:text-white transition-colors duration-300",
                {
                  "bg-primary text-white": activeSection === "skills",
                }
              )}
            >
              Skills
            </div>
          </li>
          <li>
            <div
              onClick={() => {
                setActiveSection("projects");
                scrollSection("projects");
                setIsOpen(false);
              }}
              className={cn(
                "rounded p-1 hover:bg-primary hover:text-white transition-colors duration-300",
                {
                  "bg-primary text-white": activeSection === "projects",
                }
              )}
            >
              Projects
            </div>
          </li>
          <li>
            <div
              onClick={() => {
                setActiveSection("testimonials");
                scrollSection("testimonials");
                setIsOpen(false);
              }}
              className={cn(
                "rounded p-1 hover:bg-primary hover:text-white transition-colors duration-300",
                {
                  "bg-primary text-white": activeSection === "testimonials",
                }
              )}
            >
              Testimonial
            </div>
          </li>
          <li>
            <div
              onClick={() => {
                setActiveSection("experience");
                scrollSection("experience");
                setIsOpen(false);
              }}
              className={cn(
                "rounded p-1 hover:bg-primary hover:text-white transition-colors duration-300",
                {
                  "bg-primary text-white": activeSection === "experience",
                }
              )}
            >
              Experience
            </div>
          </li>
          <li>
            <div
              onClick={() => {
                setActiveSection("contact-me");
                scrollSection("contact-me");
                setIsOpen(false);
              }}
              className={cn(
                "rounded p-1 hover:bg-primary hover:text-white transition-colors duration-300",
                {
                  "bg-primary text-white": activeSection === "contact-me",
                }
              )}
            >
              Contact Me
            </div>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
