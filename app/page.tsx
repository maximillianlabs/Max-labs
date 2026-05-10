"use client";
import { useState, useEffect } from "react";
import Preloader from "./components/ui/Preloader";
import Cursor from "./components/ui/Cursor";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Studio from "./components/sections/Studio";
import Process from "./components/sections/Process";
import Contact from "./components/sections/Contact";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [loading]);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <Cursor />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:text-obsidian focus:px-4 focus:py-2 focus:rounded text-sm font-sans">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <Studio />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
