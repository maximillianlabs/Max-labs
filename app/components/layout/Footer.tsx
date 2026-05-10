import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-white/5 px-6 md:px-12 py-10" role="contentinfo">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <Image
            src="/logo.png"
            alt="Maxillian Labs"
            width={140}
            height={40}
            className="h-8 w-auto object-contain"
            priority
          />
        <p className="font-sans font-300 text-[11px] tracking-widest uppercase text-ivory/20 order-last md:order-none">
          © {new Date().getFullYear()} Maxillian Labs. All rights reserved.
        </p>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-6">
            {["Services","Studio","Process","Contact"].map(l => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="font-sans font-300 text-[11px] tracking-widest uppercase text-ivory/30 hover:text-ivory transition-colors duration-300">{l}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
