"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  { title: "Precision", desc: "Every decision — typographic, spatial, chromatic — is intentional. We don't guess; we design with conviction." },
  { title: "Utility", desc: "Beautiful is not enough. Every experience we build is engineered to perform, convert, and endure the test of time." },
  { title: "Partnership", desc: "We embed deeply into your vision. Your success is our portfolio. We think like founders, not vendors." },
];

const STATS = [
  { val: "48", suffix: "h", label: "First concepts" },
  { val: "100", suffix: "%", label: "Satisfaction target" },
  { val: "3", suffix: "×", label: "Avg conversion lift" },
  { val: "∞", suffix: "", label: "Revisions to perfect" },
];

export default function Studio() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".studio-block", { opacity: 0, y: 45 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } });
      gsap.fromTo(".hr-draw", { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".hr-draw", start: "top 85%" } });

      // Count up
      document.querySelectorAll(".count-up").forEach(el => {
        const target = Number(el.getAttribute("data-target"));
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v).toString(); },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="studio" className="bg-obsidian px-6 md:px-12 py-24 md:py-36 border-t border-white/5" aria-label="About the studio">
      {/* Header */}
      <div className="studio-block opacity-0 mb-20 md:mb-28">
        <p className="section-label mb-5">About the studio</p>
        <div className="grid md:grid-cols-2 gap-8 md:gap-20">
          <h2 className="font-serif text-[clamp(34px,4.5vw,58px)] leading-[1.06] tracking-tight text-ivory">
            We don't just create for the eye — we <em className="not-italic gold-shimmer">engineer</em> for the mission.
          </h2>
          <div className="flex flex-col justify-end gap-5 pt-2">
            <p className="font-sans font-300 text-[15px] leading-[1.9] text-ivory/45">
              At Maxillian Labs, we architect digital legacies. Based in Nigeria and serving a global clientele, we operate at the intersection of aesthetic precision and raw utility.
            </p>
            <p className="font-sans font-300 text-[15px] leading-[1.9] text-ivory/45">
              We partner with visionaries — from ambitious startups to established enterprises — to forge digital experiences that are as relentless in performance as they are arresting in design.
            </p>
          </div>
        </div>
      </div>

      <hr className="hr-draw hr-gold mb-20 md:mb-28" />

      {/* Mission + Vision */}
      <div className="studio-block opacity-0 grid md:grid-cols-2 gap-12 md:gap-24 mb-20 md:mb-28">
        <div>
          <p className="section-label mb-5">Mission</p>
          <p className="font-serif text-[20px] md:text-[24px] leading-[1.5] text-ivory/75">
            To deliver world-class web design and development from Nigeria to the world — proving that geography is no barrier to excellence.
          </p>
        </div>
        <div>
          <p className="section-label mb-5">Vision</p>
          <p className="font-serif text-[20px] md:text-[24px] leading-[1.5] text-ivory/75">
            To become the most trusted African web agency for international businesses — known for precision, quality, and results.
          </p>
        </div>
      </div>

      {/* Pillars */}
      <div className="studio-block opacity-0 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 mb-20 md:mb-28">
        {PILLARS.map(p => (
          <div key={p.title} className="bg-obsidian p-8 md:p-10 group hover:bg-white/[0.02] transition-colors duration-500">
            <div className="w-8 h-px bg-gold mb-8 group-hover:w-16 transition-all duration-500" aria-hidden="true" />
            <h3 className="font-serif text-[22px] text-ivory mb-4">{p.title}</h3>
            <p className="font-sans font-300 text-[13px] leading-[1.85] text-ivory/38">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="studio-block opacity-0 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
        {STATS.map(s => (
          <div key={s.label} className="bg-obsidian p-8 md:p-12">
            <div className="font-serif text-[48px] md:text-[56px] leading-none text-ivory mb-3">
              {s.val === "∞"
                ? <span aria-label="infinite">∞</span>
                : <><span className="count-up" data-target={s.val}>0</span><span className="text-gold">{s.suffix}</span></>
              }
            </div>
            <p className="font-sans font-300 text-[10px] tracking-widest uppercase text-ivory/28">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}