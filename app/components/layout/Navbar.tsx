"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current, { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 });
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scroll = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 transition-all duration-500 ${
          scrolled ? "bg-obsidian/90 backdrop-blur-md border-b border-white/5" : ""
        }`}
        aria-label="Main navigation"
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center hover:opacity-80 transition-opacity duration-300"
          aria-label="Back to top"
        >
          <Image
            src="/logo.png"
            alt="Maxillian Labs"
            width={140}
            height={40}
            className="h-8 w-auto object-contain"
            priority
          />
        </button>

        <ul className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map(l => (
            <li key={l.label}>
              <button onClick={() => scroll(l.href)} className="text-[11px] tracking-widest2 uppercase font-sans font-300 text-ivory/45 hover:text-ivory transition-colors duration-300 link-underline">
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button
            onClick={() => scroll("#contact")}
            className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-widest uppercase font-sans border border-gold/35 text-gold px-5 py-2.5 rounded-full hover:bg-gold hover:text-obsidian transition-all duration-300"
          >
            Start a project
          </button>
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className={`block w-6 h-px bg-ivory transition-all duration-300 ${open ? "rotate-45 translate-y-[6px]" : ""}`} />
            <span className={`block h-px bg-ivory transition-all duration-300 ${open ? "opacity-0 w-6" : "w-4"}`} />
            <span className={`block w-6 h-px bg-ivory transition-all duration-300 ${open ? "-rotate-45 -translate-y-[6px]" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-obsidian flex flex-col justify-center px-8 transition-all duration-500 md:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div className="absolute top-6 left-6">
          <Image
            src="/logo.png"
            alt="Maxillian Labs"
            width={120}
            height={36}
            className="h-7 w-auto object-contain"
          />
        </div>
        <ul className="flex flex-col gap-8">
          {NAV_LINKS.map(l => (
            <li key={l.label}>
              <button onClick={() => scroll(l.href)} className="font-serif text-[40px] text-ivory hover:text-gold transition-colors duration-300">
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button onClick={() => scroll("#contact")} className="mt-2 inline-flex items-center text-[11px] tracking-widest uppercase font-sans border border-gold/35 text-gold px-6 py-3 rounded-full hover:bg-gold hover:text-obsidian transition-all duration-300">
              Start a project
            </button>
          </li>
        </ul>
        <p className="absolute bottom-10 left-8 text-[10px] tracking-widest uppercase text-ivory/20">Lagos, Nigeria — Global</p>
      </div>
    </>
  );
}