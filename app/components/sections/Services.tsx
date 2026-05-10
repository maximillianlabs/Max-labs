"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { n: "01", title: "Web Design", desc: "Bespoke digital experiences built with obsessive attention to typography, hierarchy, and spatial rhythm. Every pixel is intentional.", tags: ["UI Design","Interaction","Prototyping"] },
  
  { n: "03", title: "Development", desc: "Clean, performant code that brings design visions to life. Fast, accessible, and engineered to last. Built on Next.js and modern standards.", tags: ["Next.js","React","Tailwind","No-code systems","ETC"] },
  
  { n: "05", title: "SEO & Performance", desc: "We build with search in mind from day one. Semantic markup, Core Web Vitals, structured data — visibility that compounds over time.", tags: ["Technical SEO","Analytics","CRO"] },
  
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".svc-header", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".svc-header", start: "top 85%" } });
      gsap.fromTo(".svc-card", { opacity: 0, y: 55 }, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.09, scrollTrigger: { trigger: ".svc-grid", start: "top 80%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="bg-obsidian px-6 md:px-12 py-24 md:py-36 border-t border-white/5" aria-label="Services">
      <div className="svc-header opacity-0 flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-24 gap-6">
        <div>
          <p className="section-label mb-5">What we do</p>
          <h2 className="font-serif text-[clamp(36px,4.5vw,60px)] leading-[1.05] tracking-tight text-ivory">
            Services built<br /><em className="not-italic text-ivory/25">for impact</em>
          </h2>
        </div>
        <p className="font-sans font-300 text-[14px] leading-[1.8] text-ivory/40 max-w-[280px]">
          Every engagement starts with intention. We take fewer projects so we can do them better.
        </p>
      </div>

      <div className="svc-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/5">
        {SERVICES.map((s) => (
          <div key={s.n} className="svc-card opacity-0 group border-b border-r border-white/5 p-8 md:p-10 hover:bg-white/[0.02] transition-colors duration-500">
            <div className="flex items-start justify-between mb-10">
              <span className="font-sans text-[11px] tracking-widest text-ivory/18">{s.n}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold/0 group-hover:bg-gold transition-all duration-400" />
            </div>
            <h3 className="font-serif text-[22px] leading-tight text-ivory mb-5 group-hover:text-gold transition-colors duration-400">{s.title}</h3>
            <p className="font-sans font-300 text-[13px] leading-[1.85] text-ivory/38 mb-8">{s.desc}</p>
            <div className="flex flex-wrap gap-2">
              {s.tags.map(t => (
                <span key={t} className="font-sans text-[10px] tracking-widest uppercase text-ivory/20 border border-white/5 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
