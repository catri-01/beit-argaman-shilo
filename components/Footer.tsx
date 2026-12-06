import { MARY_DESIGN_URL, WHATSAPP_NUMBER } from "@/data/fabrics";

export function Footer() {
  return (
    <footer className="bg-[#F6F3EE] border-t border-[#1D1A17]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo complet, en petit */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-woven-shin.svg"
          alt="Beit Argaman · Shilo"
          className="w-32 sm:w-36 h-auto shrink-0"
        />

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] tracking-[0.18em] uppercase text-[#1D1A17]/70">
          <a href="#catalogue" className="hover:text-[#7A203B] transition-colors">Nos Tissus</a>
          <a href="#maison" className="hover:text-[#7A203B] transition-colors">La Maison</a>
          <a href={MARY_DESIGN_URL} className="hover:text-[#7A203B] transition-colors">Mary Design</a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#7A203B] transition-colors"
          >
            WhatsApp
          </a>
        </nav>

        <div className="text-center md:text-right text-[11px] text-[#8A8178] leading-relaxed">
          <p className="tracking-[0.16em] uppercase">Pointe-Noire · Prix en FCFA</p>
          <p>© {new Date().getFullYear()} Beit Argaman · Shilo · Visuels d&apos;illustration</p>
        </div>
      </div>
    </footer>
  );
}
