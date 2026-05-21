"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { realisations, type Realisation, type RealisationCategory } from "@/data/realisations";
import { siteConfig } from "@/data/site";

type Filter = "all" | RealisationCategory;
type AudienceFilter = "all" | "homme" | "femme" | "enfant" | "unisexe";

export default function RealisationsContent() {
  const t = useTranslations("realisations");
  const [filter, setFilter] = useState<Filter>("all");
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>("all");
  const [selected, setSelected] = useState<Realisation | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const categories: { key: Filter; label: string }[] = [
    { key: "all", label: t("filters.all") },
    { key: "vetements", label: t("filters.vetements") },
    { key: "lingerie", label: t("filters.lingerie") },
    { key: "travail", label: t("filters.travail") },
    { key: "sport", label: t("filters.sport") },
    { key: "uniformes", label: t("filters.uniformes") },
  ];

  const audiences: { key: AudienceFilter; label: string }[] = [
    { key: "all", label: t("filters.all") },
    { key: "homme", label: t("audience.homme") },
    { key: "femme", label: t("audience.femme") },
    { key: "enfant", label: t("audience.enfant") },
    { key: "unisexe", label: t("audience.unisexe") },
  ];

  const filtered = realisations.filter((r) => {
    const catOk = filter === "all" || r.category === filter;
    const audOk = audienceFilter === "all" || r.audience === audienceFilter;
    return catOk && audOk;
  });

  const openModal = useCallback((item: Realisation) => {
    setSelected(item);
    setPhotoIndex(0);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setSelected(null);
    document.body.style.overflow = "";
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-[#0a0a0a] overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              rgba(201,168,76,0.3) 0px,
              rgba(201,168,76,0.3) 1px,
              transparent 1px,
              transparent 40px
            )`,
          }}
        />
        <div className="relative max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#c9a84c]" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#c9a84c]">
                Portfolio
              </span>
            </div>
            <h1
              className="text-4xl md:text-6xl font-light text-[#f5f2ed] leading-tight mb-6 max-w-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t("heroTitle")}
            </h1>
            <p className="text-base text-[#9a9590] max-w-2xl leading-relaxed mb-8">
              {t("heroSubtitle")}
            </p>
            <p className="text-sm text-[#9a9590]/60 max-w-2xl leading-relaxed border-l-2 border-[#c9a84c]/30 pl-4 italic">
              {t("intro")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-[#0a0a0a] sticky top-[64px] z-30 border-b border-white/5">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 py-4">
          <div className="flex flex-wrap gap-2 mb-2">
            {categories.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`text-[10px] tracking-[0.2em] uppercase px-4 py-2 transition-all duration-200 ${
                  filter === key
                    ? "bg-[#c9a84c] text-[#0a0a0a]"
                    : "border border-white/10 text-[#9a9590] hover:border-white/30 hover:text-[#f5f2ed]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {audiences.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setAudienceFilter(key)}
                className={`text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 transition-all duration-200 ${
                  audienceFilter === key
                    ? "bg-[#c9a84c]/20 text-[#c9a84c] border border-[#c9a84c]/40"
                    : "border border-white/5 text-[#9a9590]/60 hover:text-[#9a9590]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-[#0a0a0a] py-16">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group cursor-pointer"
                  onClick={() => openModal(item)}
                >
                  <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    {/* Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url('${item.images[0]}')` }}
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

                    {/* Hover indicator */}
                    <div className="absolute top-4 right-4 w-7 h-7 border border-[#c9a84c]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-[8px] tracking-wider text-[#c9a84c]">+</span>
                    </div>

                    {/* Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="text-[8px] tracking-[0.3em] uppercase text-[#c9a84c] mb-1 block">
                        {item.category} · {item.audience}
                      </span>
                      <h3
                        className="text-base font-light text-[#f5f2ed]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.name}
                      </h3>
                    </div>

                    {/* Multiple images indicator */}
                    {item.images.length > 1 && (
                      <div className="absolute top-4 left-4 flex gap-1">
                        {item.images.map((_, i) => (
                          <div key={i} className="w-1 h-1 rounded-full bg-[#c9a84c]/60" />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-[#9a9590]">
              <p className="text-base">Aucune réalisation dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
            onClick={(e) => e.target === e.currentTarget && closeModal()}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#111010] border border-white/8 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              {/* Close */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-9 h-9 border border-white/20 flex items-center justify-center text-[#9a9590] hover:text-[#f5f2ed] hover:border-white/40 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left: Image */}
                <div className="relative">
                  <div
                    className="h-72 md:h-full min-h-[300px] bg-cover bg-center"
                    style={{ backgroundImage: `url('${selected.images[photoIndex]}')` }}
                  />

                  {/* Thumbnails */}
                  {selected.images.length > 1 && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4">
                      {selected.images.map((img, i) => (
                        <button
                          key={i}
                          onClick={() => setPhotoIndex(i)}
                          className={`w-10 h-10 bg-cover bg-center border-2 transition-all ${
                            i === photoIndex ? "border-[#c9a84c]" : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                          style={{ backgroundImage: `url('${img}')` }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Nav arrows */}
                  {selected.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setPhotoIndex((i) => Math.max(0, i - 1))}
                        disabled={photoIndex === 0}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 border border-white/20 flex items-center justify-center text-[#9a9590] disabled:opacity-20 hover:border-white/40 transition-colors"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <button
                        onClick={() => setPhotoIndex((i) => Math.min(selected.images.length - 1, i + 1))}
                        disabled={photoIndex === selected.images.length - 1}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 border border-white/20 flex items-center justify-center text-[#9a9590] disabled:opacity-20 hover:border-white/40 transition-colors"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </>
                  )}
                </div>

                {/* Right: Info */}
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] tracking-[0.3em] uppercase text-[#c9a84c] mb-3 block">
                      {selected.category} · {selected.audience}
                    </span>
                    <h2
                      className="text-2xl md:text-3xl font-light text-[#f5f2ed] mb-4"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {selected.name}
                    </h2>
                    <div className="w-10 h-px bg-[#c9a84c] mb-6" />
                    <p className="text-sm text-[#9a9590] leading-relaxed mb-6">
                      {selected.description}
                    </p>

                    {/* Optional details */}
                    {selected.material && (
                      <div className="flex gap-3 mb-3">
                        <span className="text-[9px] tracking-[0.2em] uppercase text-[#c9a84c] w-20 shrink-0">
                          {t("material")}
                        </span>
                        <span className="text-xs text-[#9a9590]">{selected.material}</span>
                      </div>
                    )}
                    {selected.usage && (
                      <div className="flex gap-3 mb-3">
                        <span className="text-[9px] tracking-[0.2em] uppercase text-[#c9a84c] w-20 shrink-0">
                          {t("usage")}
                        </span>
                        <span className="text-xs text-[#9a9590]">{selected.usage}</span>
                      </div>
                    )}
                    {selected.customizable && (
                      <div className="flex gap-3 mb-3">
                        <span className="text-[9px] tracking-[0.2em] uppercase text-[#c9a84c] w-20 shrink-0">
                          {t("customizable")}
                        </span>
                        <span className="text-xs text-[#c9a84c]">✓</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-8">
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Bonjour, je suis intéressé par une réalisation similaire à : ${selected.name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 bg-[#c9a84c] text-[#0a0a0a] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#e4c97e] transition-colors"
                    >
                      <MessageCircle size={14} />
                      {t("modalBtn")}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
