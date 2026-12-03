"use client";

import { useState } from "react";
import { ArrowUpRight, X, MessageCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { FabricCard } from "@/components/FabricCard";
import {
  FABRICS,
  FabricCategory,
  FabricItem,
  WHATSAPP_NUMBER,
  MARY_DESIGN_URL,
} from "@/data/fabrics";

const FILTERS: { id: "all" | FabricCategory; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "soies", label: "Soies & Crêpes" },
  { id: "organzas", label: "Organzas" },
  { id: "vestes", label: "Tissus Vestes" },
  { id: "soiree", label: "Soirée" },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<"all" | FabricCategory>("all");
  const [selectedFabric, setSelectedFabric] = useState<FabricItem | null>(null);
  const [quantity, setQuantity] = useState<number>(3);
  const [orderType, setOrderType] = useState<"tissu" | "confection">("tissu");

  const filteredFabrics =
    activeFilter === "all"
      ? FABRICS
      : FABRICS.filter((item) => item.category === activeFilter);

  const openOrderModal = (fabric: FabricItem) => {
    setSelectedFabric(fabric);
    setQuantity(fabric.unitType === "mètre" ? 3 : 1);
    setOrderType("tissu");
  };

  const buildWhatsAppLink = () => {
    if (!selectedFabric) return "#";
    const total = selectedFabric.price * quantity;
    const optionText =
      orderType === "tissu"
        ? "Achat du tissu seul"
        : "Tissu + demande de confection (Mary Design)";
    const message = `Bonjour Beit Argaman • Shilo,\nJe souhaite commander :\n- Tissu : ${selectedFabric.name}\n- Option : ${optionText}\n- Quantité : ${quantity} ${selectedFabric.unitType}(s)\n- Estimation tissu : ${total.toLocaleString("fr-FR")} FCFA`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <HeroCarousel />

      <main id="catalogue" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#7A203B] mb-2">
              Archive & Catalogue
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1D1A17]">
              Nos tissus au mètre & à la pièce
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 text-xs tracking-[0.16em] uppercase border transition-colors ${
                  activeFilter === filter.id
                    ? "bg-[#1D1A17] text-[#F6F3EE] border-[#1D1A17]"
                    : "bg-transparent text-[#1D1A17]/75 border-[#1D1A17]/20 hover:border-[#1D1A17]"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filteredFabrics.map((fabric) => (
            <FabricCard
              key={fabric.id}
              fabric={fabric}
              onOrder={openOrderModal}
            />
          ))}
        </div>
      </main>

      <section
        id="mary-design"
        className="bg-[#EFECE6] border-y border-[#1D1A17]/10 py-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/5] max-h-[540px] bg-[#1D1A17] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80"
              alt="Création Mary Design"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="max-w-lg">
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#7A203B] mb-3">
              Maison Partenaire
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1D1A17] leading-tight mb-5">
              Envie d&apos;une tenue déjà confectionnée ?
            </h2>
            <p className="text-sm sm:text-base text-[#1D1A17]/80 leading-relaxed mb-8">
              Chez <strong>Beit Argaman • Shilo</strong>, vous êtes libre
              d&apos;acheter votre tissu pour le confier au couturier de votre
              choix. Si vous souhaitez découvrir des modèles créés à partir de
              nos étoffes ou commander une pièce sur-mesure, explorez l&apos;univers
              de <strong>Mary Design</strong>.
            </p>
            <a
              href={MARY_DESIGN_URL}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1D1A17] text-[#F6F3EE] text-xs tracking-[0.2em] uppercase hover:bg-[#7A203B] transition-colors"
            >
              Découvrir Mary Design
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="maison" className="max-w-3xl mx-auto px-5 sm:px-8 py-20 text-center">
        <p className="font-serif text-xl text-[#7A203B] mb-2" dir="rtl">
          בית ארגמן · שילה
        </p>
        <h2 className="font-serif text-3xl text-[#1D1A17] mb-5">
          Beit Argaman • Shilo
        </h2>
        <p className="text-sm sm:text-base text-[#1D1A17]/80 leading-relaxed">
          « Argaman », la pourpre des étoffes précieuses. Une maison qui
          sélectionne chaque tissu comme on choisit une pierre : pour la noblesse
          de sa trame, la justesse de son tombé et sa lumière.
        </p>
      </section>

      <footer className="border-t border-[#1D1A17]/10 py-10 text-xs text-[#8A8178]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Beit Argaman • Shilo — Maison de tissus</p>
          <p>Pointe-Noire · Prix affichés en FCFA</p>
        </div>
      </footer>

      {selectedFabric && (
        <div className="fixed inset-0 z-50 bg-[#1D1A17]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F6F3EE] border border-[#1D1A17]/15 max-w-md w-full p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setSelectedFabric(null)}
              aria-label="Fermer"
              className="absolute top-4 right-4 p-2 text-[#8A8178] hover:text-[#1D1A17]"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[10px] tracking-[0.24em] uppercase text-[#7A203B] mb-1">
              Réservation rapide
            </p>
            <h3 className="font-serif text-2xl text-[#1D1A17] mb-4">
              {selectedFabric.name}
            </h3>

            <div className="grid grid-cols-2 gap-2 mb-5">
              <button
                type="button"
                onClick={() => setOrderType("tissu")}
                className={`py-2.5 px-3 text-xs border text-center transition-colors ${
                  orderType === "tissu"
                    ? "bg-[#1D1A17] text-[#F6F3EE] border-[#1D1A17]"
                    : "border-[#1D1A17]/20 text-[#1D1A17]"
                }`}
              >
                Tissu seul
              </button>
              <button
                type="button"
                onClick={() => setOrderType("confection")}
                className={`py-2.5 px-3 text-xs border text-center transition-colors ${
                  orderType === "confection"
                    ? "bg-[#7A203B] text-[#F6F3EE] border-[#7A203B]"
                    : "border-[#1D1A17]/20 text-[#1D1A17]"
                }`}
              >
                + Confection (Mary Design)
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-xs uppercase tracking-[0.16em] text-[#8A8178] mb-2">
                Quantité ({selectedFabric.unitType}s)
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 bg-white border border-[#1D1A17]/20 text-sm"
              />
            </div>

            <div className="flex items-center justify-between py-3 border-y border-[#1D1A17]/10 mb-6 text-sm">
              <span className="text-[#8A8178]">Estimation tissu :</span>
              <span className="font-medium text-[#1D1A17]">
                {(selectedFabric.price * quantity).toLocaleString("fr-FR")} FCFA
              </span>
            </div>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-[#7A203B] text-[#F6F3EE] text-xs tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#61182E] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Envoyer sur WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}