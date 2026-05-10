"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const MARQUEE_ITEMS = ["Web Design","UI/UX Strategy","Development",,"SEO Optimization"];

export default function Hero() {
  const gridRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const line2 = useRef<HTMLSpanElement>(null);
  const line3 = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.1 });
    gsap.set([line1.current, line2.current, line3.current], { y: "105%", opacity: 0 });
    gsap.set([tagRef.current, descRef.current, ctaRef.current, scrollRef.current], { opacity: 0, y: 20 });
    gsap.set(gridRef.current, { opacity: 0 });

    tl.to(gridRef.current, { opacity: 1, duration: 2 })
      .to(tagRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=1.5")
      .to([line1.current, line2.current, line3.current], { y: "0%", opacity: 1, duration: 1.1, stagger: 0.13 }, "-=0.5")
      .to(descRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.6")
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      .to(scrollRef.current, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5");

    const onScroll = () => {
      if (gridRef.current) gridRef.current.style.transform = `translateY(${window.scrollY * 0.22}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-10 px-6 md:px-12 overflow-hidden bg-obsidian" aria-label="Hero">
      {/* Background grid */}
      <div ref={gridRef} className="absolute inset-0 pointer-events-none opacity-0"
        style={{ backgroundImage: "linear-gradient(rgba(201,162,39,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,162,39,0.04) 1px,transparent 1px)", backgroundSize: "80px 80px" }} />
      {/* Glow orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,162,39,0.05) 0%, transparent 68%)" }} />

      {/* Tag */}
      <p ref={tagRef} className="section-label flex items-center gap-3 opacity-0">
        <span className="gold-line" aria-hidden="true" />
        Est. 2025 · Web Design Studio · Lagos, Nigeria
      </p>

      {/* Headline */}
      <div className="flex-1 flex flex-col justify-center py-16 md:py-0">
        <h1 className="font-serif text-[clamp(50px,8.5vw,110px)] leading-[0.92] tracking-[-0.025em] text-ivory">
          <span className="block overflow-hidden pb-2"><span ref={line1} className="block">We architect</span></span>
          <span className="block overflow-hidden pb-2"><span ref={line2} className="block">digital <em className="gold-shimmer not-italic">legacies.</em></span></span>
          <span className="block overflow-hidden pb-2"><span ref={line3} className="block text-ivory/25">Not just sites.</span></span>
        </h1>

        <div className="mt-14 md:mt-20 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <p ref={descRef} className="font-sans font-300 text-[15px] leading-[1.9] text-ivory/45 max-w-[400px] opacity-0">
            Based in Nigeria. Serving global clientele. We operate at the intersection of aesthetic precision and raw utility — building experiences that make businesses grow.
          </p>
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-start sm:items-center gap-5 opacity-0">
            <button
              onClick={() => scrollTo("#services")}
              className="group inline-flex items-center gap-4 font-sans text-[11px] tracking-widest uppercase text-gold border border-gold/40 px-6 py-3.5 rounded-full hover:bg-gold hover:text-obsidian transition-all duration-400"
            >
              Explore services
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" aria-hidden="true">
                <path d="M1 13L13 1M13 1H5M13 1v8" />
              </svg>
            </button>
            <button onClick={() => scrollTo("#contact")} className="font-sans text-[11px] tracking-widest uppercase text-ivory/35 hover:text-ivory transition-colors duration-300 link-underline">
              Start a project
            </button>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="overflow-hidden border-t border-white/5 pt-5 -mx-6 md:-mx-12" aria-hidden="true">
        <div className="marquee-track flex whitespace-nowrap w-max">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="font-serif text-[13px] italic text-ivory/18 px-8 border-r border-white/5">{item}</span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 opacity-0 hidden md:flex flex-col items-center gap-3" aria-hidden="true">
        <div className="w-px h-14 bg-gradient-to-b from-transparent to-gold/35" />
        <p className="font-sans text-[10px] tracking-widest uppercase text-ivory/20" style={{ writingMode: "vertical-rl" }}>Scroll</p>
      </div>
    </section>
  );
}
