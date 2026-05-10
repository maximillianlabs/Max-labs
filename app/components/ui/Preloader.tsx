"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrapRef.current, {
          yPercent: -100,
          duration: 1.1,
          ease: "power4.inOut",
          delay: 0.15,
          onComplete,
        });
      },
    });

    gsap.set(logoRef.current, { y: 30, opacity: 0 });
    gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left" });
    gsap.set(tagRef.current, { opacity: 0, y: 10 });
    gsap.set(barRef.current, { scaleX: 0, transformOrigin: "left" });

    tl.to(logoRef.current, { y: 0, opacity: 1, duration: 1.0, ease: "power4.out", delay: 0.2 })
      .to(lineRef.current, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, "-=0.3")
      .to(tagRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.4")
      .to(barRef.current, { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, "-=0.3")
      .to({}, { duration: 0.5 });
  }, [onComplete]);

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[9999] bg-obsidian flex flex-col items-center justify-center"
      aria-hidden="true"
    >
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#c9a227 1px,transparent 1px),linear-gradient(90deg,#c9a227 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,162,39,0.06) 0%, transparent 70%)" }}
      />

      {/* Logo */}
      <div className="relative z-10 text-center px-6">
        <div ref={logoRef} className="flex items-center justify-center mb-0">
          <Image
            src="/logo.png"
            alt="Maxillian Labs"
            width={220}
            height={64}
            className="h-14 w-auto object-contain"
            priority
          />
        </div>
        <div ref={lineRef} className="w-full h-px my-5" style={{ background: "linear-gradient(90deg,transparent,rgba(201,162,39,0.5),transparent)" }} />
        <p ref={tagRef} className="font-sans font-300 text-[10px] tracking-[0.22em] uppercase text-ivory/30">
          Web Design Studio · Lagos, Nigeria
        </p>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5">
        <div ref={barRef} className="h-full" style={{ background: "linear-gradient(90deg,transparent,#c9a227,transparent)" }} />
      </div>
    </div>
  );
}