"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
gsap.registerPlugin(ScrollTrigger);

const PROJECT_TYPES = ["Website Design","Brand Identity","Web Development","Design System","Other"];
type Status = "idle" | "sending" | "done" | "error";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [selected, setSelected] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-block", { opacity: 0, y: 45 }, {
        opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setStatus("done");
      formRef.current.reset();
      setSelected("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="bg-obsidian px-6 md:px-12 py-24 md:py-36 border-t border-white/5" aria-label="Contact">
      <div className="max-w-3xl">
        <div className="contact-block opacity-0 mb-16 md:mb-20">
          <p className="section-label mb-5">Start a project</p>
          <h2 className="font-serif text-[clamp(40px,6vw,80px)] leading-[1] tracking-tight text-ivory">
            Let's build something{" "}
            <em className="not-italic gold-shimmer">remarkable.</em>
          </h2>
        </div>

        {status === "done" ? (
          <div className="py-24 flex flex-col items-start gap-6">
            <div className="w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <p className="font-serif text-[28px] text-ivory">Message received.</p>
            <p className="font-sans font-300 text-[14px] text-ivory/40">We'll be in touch within 24 hours.</p>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-0" noValidate>
            {/* Name + Email */}
            <div className="contact-block opacity-0 grid md:grid-cols-2 gap-0 border-b border-white/5">
              <div className="py-8 md:pr-10 border-b md:border-b-0 md:border-r border-white/5">
                <label htmlFor="from_name" className="block text-[10px] tracking-widest uppercase text-ivory/28 mb-3 font-sans">Your name</label>
                <input id="from_name" name="from_name" type="text" required placeholder="Jane Doe" autoComplete="name"
                  className="w-full bg-transparent font-sans font-300 text-[16px] text-ivory placeholder:text-ivory/18 outline-none border-b border-white/8 pb-2 focus:border-gold/40 transition-colors duration-300 caret-gold" />
              </div>
              <div className="py-8 md:pl-10">
                <label htmlFor="from_email" className="block text-[10px] tracking-widest uppercase text-ivory/28 mb-3 font-sans">Email address</label>
                <input id="from_email" name="from_email" type="email" required placeholder="you@company.com" autoComplete="email"
                  className="w-full bg-transparent font-sans font-300 text-[16px] text-ivory placeholder:text-ivory/18 outline-none border-b border-white/8 pb-2 focus:border-gold/40 transition-colors duration-300 caret-gold" />
              </div>
            </div>

            {/* Project type — hidden input carries the selected value */}
            <input type="hidden" name="project_type" value={selected} />
            <div className="contact-block opacity-0 py-8 border-b border-white/5">
              <p className="text-[10px] tracking-widest uppercase text-ivory/28 mb-5 font-sans">Project type</p>
              <div className="flex flex-wrap gap-3" role="group" aria-label="Select project type">
                {PROJECT_TYPES.map(t => (
                  <button key={t} type="button" onClick={() => setSelected(t)} aria-pressed={selected === t}
                    className={`font-sans text-[11px] tracking-widest uppercase px-5 py-2.5 rounded-full border transition-all duration-300 ${selected === t ? "border-gold bg-gold/10 text-gold" : "border-white/8 text-ivory/35 hover:border-white/20 hover:text-ivory/60"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="contact-block opacity-0 py-8 border-b border-white/5">
              <label htmlFor="budget" className="block text-[10px] tracking-widest uppercase text-ivory/28 mb-3 font-sans">Rough budget (USD)</label>
              <input id="budget" name="budget" type="text" placeholder="e.g. $2,000 – $5,000"
                className="w-full bg-transparent font-sans font-300 text-[16px] text-ivory placeholder:text-ivory/18 outline-none border-b border-white/8 pb-2 focus:border-gold/40 transition-colors duration-300 caret-gold" />
            </div>

            {/* Message */}
            <div className="contact-block opacity-0 py-8 border-b border-white/5">
              <label htmlFor="message" className="block text-[10px] tracking-widest uppercase text-ivory/28 mb-3 font-sans">Tell us about your project</label>
              <textarea id="message" name="message" required rows={4} placeholder="What are you building, and when do you need it?"
                className="w-full bg-transparent font-sans font-300 text-[16px] text-ivory placeholder:text-ivory/18 outline-none resize-none caret-gold leading-relaxed" />
            </div>

            {status === "error" && (
              <p className="pt-4 font-sans text-[13px] text-red-400/80">
                Something went wrong. Please try again or email us directly.
              </p>
            )}

            {/* Submit */}
            <div className="contact-block opacity-0 pt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <button type="submit" disabled={status === "sending"}
                className="group inline-flex items-center gap-5 font-serif text-[22px] italic text-ivory hover:text-gold transition-colors duration-400 disabled:opacity-50 disabled:cursor-not-allowed">
                {status === "sending" ? "Sending..." : "Send enquiry"}
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-ivory/18 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-400">
                  {status === "sending" ? (
                    <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" aria-hidden="true">
                      <path d="M2 14L14 2M14 2H6M14 2v8" />
                    </svg>
                  )}
                </span>
              </button>
              <p className="font-sans font-300 text-[12px] text-ivory/22">We reply within 24 hours.</p>
            </div>
          </form>
        )}
      </div>

      {/* Contact details */}
      <div className="contact-block opacity-0 mt-24 md:mt-32 pt-12 border-t border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-20">
        <div>
          <p className="section-label mb-3">Email</p>
          <a href="mailto:hello@maxillianlabs.com" className="font-sans font-300 text-[14px] text-ivory/45 hover:text-gold transition-colors duration-300 link-underline">Contact@maxillianlabs.com</a>
        </div>
        <div>
          <p className="section-label mb-3">Location</p>
          <p className="font-sans font-300 text-[14px] text-ivory/45">Lagos, Nigeria<br /><span className="text-ivory/22">Available globally</span></p>
        </div>
        <div>
          <p className="section-label mb-3">Socials</p>
          <div className="flex gap-5">
            {["Twitter","Instagram","LinkedIn"].map(s => (
              <a key={s} href="#" aria-label={s} className="font-sans font-300 text-[11px] tracking-widest uppercase text-ivory/28 hover:text-gold transition-colors duration-300">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}