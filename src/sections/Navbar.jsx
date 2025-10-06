import React from "react";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-scroll";
import { socials } from "../constants/index";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Navbar = () => {
  const navRef = useRef(null);
  const LinksRef = useRef([]);
  const contactRef = useRef(null);
  const topLineRef = useRef(null);
  const bottomLineRef = useRef(null);
  const tl = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const icontl = useRef(null);
  const [isHamburgerVisible, setIsHamburgerVisible] = useState(true);
  const lastScrollY = useRef(0);

  useGSAP(() => {
    gsap.set(navRef.current, { xPercent: 100 });
    gsap.set([LinksRef.current, contactRef.current], { autoAlpha: 0, x: -20 });

    tl.current = gsap
      .timeline({ paused: true })
      .to(navRef.current, {
        xPercent: 0,
        duration: 1,
        ease: "power3.out",
      })
      .to(
        LinksRef.current,
        {
          autoAlpha: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
        },
        "<"
      )
      .to(
        contactRef.current,
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.5,
          ease: "power2.out",
        },

        "<+0.2"
      );

    icontl.current = gsap
      .timeline({ paused: true })
      .to(topLineRef.current, {
        rotation: 45,
        y: 3.3,
        duration: 0.3,
        ease: "power3.inOut",
      })
      .to(
        bottomLineRef.current,
        {
          rotation: -45,
          y: -3.3,
          duration: 0.3,
          ease: "power3.inOut",
        },
        "<"
      );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsHamburgerVisible(false);
      }
      // ✅ If scrolling up OR near top (<10px) → show
      else if (currentScrollY <= lastScrollY.current || currentScrollY < 10) {
        setIsHamburgerVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const togglemenu = () => {
    if (!isOpen) {
      tl.current.play();
      icontl.current.play();
    } else {
      tl.current.reverse();
      icontl.current.reverse();
    }
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed z-50 flex flex-col justify-between w-full h-full px-10 uppercase bg-DarkLava text-white/60 py-28 gap-y-10 
    md:w-1/2 md:left-1/2 "
      >
        <div className="flex flex-col text-5xl gap-y-2 md:text-6xl lg:text-8xl">
          {["home", "services", "about", "works", "contact"].map(
            (section, index) => (
              <div key={index} ref={(el) => (LinksRef.current[index] = el)}>
                <Link
                  className="transition-all duration-300 cursor-pointer hover:text-white"
                  to={`${section}`}
                  smooth
                  offset={0}
                  duration={2000}
                >
                  {section}
                </Link>
              </div>
            )
          )}
        </div>
        <div
          ref={contactRef}
          className="flex flex-col flex-wrap justify-between gap-8 md:flex-row"
        >
          <div className="font-light">
            <p className="tracking-wider text-white/50">E-mail</p>
            <p className="tracking-widest lowercase text-xl text-pretty">
              vivekkrsahu2004@gmail.com
            </p>
          </div>

          <div className="font-light">
            <p className="tracking-wider text-white/50">Social Media </p>
            <div className="flex flex-col flex-wrap md:flex-row gap-x-2">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300"
                >
                  {"{"}
                  {social.name}
                  {"}"}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`fixed z-50 flex flex-col items-center justify-center gap-1 transition-all duration-300 bg-DarkLava rounded-full cursor-pointer w-14 h-14 md:w-20 md:h-20 top-4 right-10 ${
          isHamburgerVisible
            ? "translate-y-0 opacity-100 "
            : "-translate-y-full opacity-0"
        }`}
        onClick={togglemenu}
        style={
          isHamburgerVisible
            ? { clipPath: "circle(50% at 50% 50%)" }
            : { clipPath: "circle(0% at 50% 50%)" }
        }
      >
        <span
          ref={topLineRef}
          className="block w-8 h-0.5 bg-white rounded-full origin-center"
        ></span>
        <span
          ref={bottomLineRef}
          className="block w-8 h-0.5 bg-white rounded-full origin-center"
        ></span>
      </div>
    </>
  );
};

export default Navbar;
