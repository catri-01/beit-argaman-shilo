"use client";

import { useState } from "react";
import { ArrowLeftRight, MessageCircle } from "lucide-react";
import { FabricItem } from "@/data/fabrics";

interface FabricCardProps {
  fabric: FabricItem;
  onOrder: (fabric: FabricItem) => void;
}

export function FabricCard({ fabric, onOrder }: FabricCardProps) {
  const [viewMode, setViewMode] = useState<"fabric" | "model">("fabric");

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] bg-[#EFECE6] overflow-hidden mb-4">
        <img
          src={viewMode === "fabric" ? fabric.fabricImage : fabric.modelImage}
          alt={
            viewMode === "fabric"
              ? fabric.name
              : `${fabric.modelName} en ${fabric.name}`
          }
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute top-3 left-3 bg-[#F6F3EE]/90 backdrop-blur-sm px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase text-[#1D1A17]">
          {viewMode === "fabric"
            ? "Tissu brut"
            : `Modèle créé · ${fabric.modelName}`}
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <div className="inline-flex bg-[#F6F3EE]/95 backdrop-blur-sm p-0.5 border border-[#1D1A17]/10">
            <button
              type="button"
              onClick={() => setViewMode("fabric")}
              className={`px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                viewMode === "fabric"
                  ? "bg-[#1D1A17] text-[#F6F3EE]"
                  : "text-[#1D1A17]/70 hover:text-[#1D1A17]"
              }`}
            >
              Tissu
            </button>
            <button
              type="button"
              onClick={() => setViewMode("model")}
              className={`px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                viewMode === "model"
                  ? "bg-[#7A203B] text-[#F6F3EE]"
                  : "text-[#1D1A17]/70 hover:text-[#1D1A17]"
              }`}
            >
              Modèle créé
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              setViewMode(viewMode === "fabric" ? "model" : "fabric")
            }
            aria-label="Basculer la vue"
            className="bg-[#F6F3EE]/95 px-2.5 py-1.5 text-[11px] text-[#1D1A17] inline-flex items-center gap-1.5 border border-[#1D1A17]/10"
          >
            <span>{viewMode === "fabric" ? "1/2" : "2/2"}</span>
            <ArrowLeftRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-2 mb-1">
        <h3 className="font-serif text-xl text-[#1D1A17]">{fabric.name}</h3>
        <span className="text-[11px] text-[#8A8178] shrink-0">
          {fabric.stockLabel}
        </span>
      </div>

      <p className="text-sm font-medium text-[#7A203B] mb-2">
        {fabric.price.toLocaleString("fr-FR")} FCFA{" "}
        <span className="text-xs font-normal text-[#8A8178]">
          / {fabric.unitType}
        </span>
      </p>

      <div className="flex items-center gap-4 py-2 my-1 border-y border-[#1D1A17]/10 text-[11px] tracking-[0.1em] text-[#8A8178]">
        <span>
          Toucher : <strong className="font-normal text-[#1D1A17]">{fabric.touch}</strong>
        </span>
        <span>•</span>
        <span>
          Tombé : <strong className="font-normal text-[#1D1A17]">{fabric.drape}</strong>
        </span>
      </div>

      <p className="text-xs text-[#1D1A17]/75 leading-relaxed mt-2 mb-4 flex-1">
        {fabric.description}
      </p>

      <button
        type="button"
        onClick={() => onOrder(fabric)}
        className="w-full py-3 border border-[#1D1A17] text-xs tracking-[0.18em] uppercase text-[#1D1A17] hover:bg-[#1D1A17] hover:text-[#F6F3EE] transition-colors inline-flex items-center justify-center gap-2"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        Commander via WhatsApp
      </button>
    </article>
  );
}