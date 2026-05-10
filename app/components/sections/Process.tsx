"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { n: "01", title: "Discovery", desc: "Deep-dive calls, brand audits, competitor analysis, and goal mapping. We understand your world before we shape it. No assumptions." },
  { n: "02", title: "Strategy", desc: "Sitemap, user flows, content hierarchy, and visual direction. Strategy is what separates great design from beautiful guesswork." },
  { n: "03", title: "Design", desc: "High-fidelity mockups crafted with obsessive attention to typography, spacing, interaction states, and motion choreography." },
  { n: "04", title: "Build", desc: "Clean, semantic code. Next.js, Tailwind, GSAP. Optimized for Core Web Vitals, accessibility, and every screen from 320px up." },
  { n: "05", title: "Launch", desc: "Rigorous QA, SEO audit, performance testing, and a smooth handoff. We deliver a living, breathing product — not just files." },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".proc-header", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".proc-header", start: "top 85%" } });
      gsap.fromTo(".proc-step", { opacity: 0, x: -25 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".proc-step", start: "top 80%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="process" className="bg-[#0d0d0d] px-6 md:px-12 py-24 md:py-36 border-t border-white/5" aria-label="Our process">
      <div className="proc-header opacity-0 flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-24 gap-6">
        <div>
          <p className="section-label mb-5">How we work</p>
          <h2 className="font-serif text-[clamp(36px,4.5vw,58px)] leading-[1.05] tracking-tight text-ivory">
            A process built<br /><em className="not-italic text-ivory/25">for clarity</em>
          </h2>
        </div>
        <p className="font-sans font-300 text-[14px] leading-[1.8] text-ivory/40 max-w-[300px]">
          No surprises. No bottlenecks. A clear, collaborative path from idea to launch.
        </p>
      </div>

      <div>
        {STEPS.map((step) => (
          <div key={step.n} className="proc-step opacity-0 grid grid-cols-[50px_1fr] md:grid-cols-[120px_220px_1fr] gap-4 md:gap-12 items-start border-t border-white/5 py-10 md:py-12 group hover:border-gold/20 transition-colors duration-400">
            <span className="font-sans text-[11px] tracking-widest text-ivory/20 pt-1">{step.n}</span>
            <h3 className="font-serif text-[24px] md:text-[28px] text-ivory group-hover:text-gold transition-colors duration-400">{step.title}</h3>
            <p className="col-span-2 md:col-span-1 font-sans font-300 text-[14px] leading-[1.9] text-ivory/38 md:pt-1">{step.desc}</p>
          </div>
        ))}
        <div className="border-t border-white/5" />
      </div>
    </section>
  );
}
