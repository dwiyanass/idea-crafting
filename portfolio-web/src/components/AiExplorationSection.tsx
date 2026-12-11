import React from 'react'
import { ArrowUpRight, Disc3, Maximize2 } from 'lucide-react'
import { AI_EXPLORATION_DATA, type Lang, UI_COPY } from '../data/portfolio'
import { ChapterBanner, Sparkle } from './BrandMarks'
import type { LightboxImage } from './LightboxAndModal'

interface AiExplorationSectionProps {
  lang: Lang
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void
}

export const AiExplorationSection: React.FC<AiExplorationSectionProps> = ({
  lang,
  onOpenLightbox,
}) => {
  const aiLightboxGallery: LightboxImage[] = [
    ...AI_EXPLORATION_DATA.portraitSteps.map((s) => ({
      src: s.image,
      title: `${UI_COPY.aiLab.portraitTitle[lang]} — Step ${s.step}`,
      subtitle: s.label[lang],
    })),
    {
      src: AI_EXPLORATION_DATA.stickersGrid,
      title: UI_COPY.aiLab.stickerTitle[lang],
      subtitle: lang === 'en' ? 'Custom character expression sheet' : 'Sheet ekspresi karakter kustom',
    },
    {
      src: AI_EXPLORATION_DATA.stickersChat,
      title: `${UI_COPY.aiLab.stickerTitle[lang]} — WhatsApp Preview`,
      subtitle: lang === 'en' ? 'Deployed live in WhatsApp sticker tray' : 'Dipakai langsung di chat WhatsApp',
    },
    {
      src: AI_EXPLORATION_DATA.posterHariSantri,
      title: UI_COPY.aiLab.posterTitle[lang],
      subtitle: UI_COPY.aiLab.posterSub[lang],
    },
    {
      src: AI_EXPLORATION_DATA.musicArtwork,
      title: UI_COPY.aiLab.musicTitle[lang],
      subtitle: UI_COPY.aiLab.musicSub[lang],
    },
  ]

  return (
    <section aria-labelledby="ai-lab-heading">
      <ChapterBanner
        id="ai-lab"
        number={UI_COPY.aiLab.chapterNum}
        title={UI_COPY.aiLab.chapterTitle[lang]}
      />

      {/* Full-bleed dark editorial band directly echoing Slides 26–28 */}
      <div className="bg-[#1E1E24] text-white py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          {/* Intro & Tooling Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F4FF7D]">
                <Sparkle className="w-3.5 h-3.5" color="#F4FF7D" />
                <span>AI x Human Creative Direction</span>
              </div>
              <h3
                id="ai-lab-heading"
                className="heading-tight text-3xl sm:text-5xl font-extrabold text-white"
              >
                {UI_COPY.aiLab.headline[lang]}
              </h3>
              <p className="text-base sm:text-lg text-white/70 leading-relaxed">
                {UI_COPY.aiLab.lead[lang]}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#26262E] border border-white/10 p-5 sm:p-6 space-y-3 text-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4FF7D]">
                  {UI_COPY.aiLab.engineLabel[lang]}
                </p>
                <p className="text-white/90 mt-1">{AI_EXPLORATION_DATA.engines}</p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4FF7D]">
                  {UI_COPY.aiLab.finishingLabel[lang]}
                </p>
                <p className="text-white/90 mt-1">{AI_EXPLORATION_DATA.finishing}</p>
              </div>
            </div>
          </div>

          {/* 1. PHOTO-TO-PORTRAIT ILLUSTRATION (4-Stage Pipeline) */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h4 className="heading-tight text-2xl sm:text-3xl font-extrabold text-white">
                  {UI_COPY.aiLab.portraitTitle[lang]}
                </h4>
                <p className="text-sm sm:text-base text-white/65 mt-1">
                  {UI_COPY.aiLab.portraitSub[lang]}
                </p>
              </div>
              <span className="font-mono text-xs text-[#F4FF7D]">01 → 04 Pipeline</span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {AI_EXPLORATION_DATA.portraitSteps.map((step, idx) => (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => onOpenLightbox(aiLightboxGallery, idx)}
                  className="group rounded-2xl overflow-hidden bg-[#26262E] border border-white/10 text-left transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#141418] flex items-center justify-center">
                    <img
                      src={step.image}
                      alt={step.label[lang]}
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        idx === 2 ? 'object-contain p-3 bg-[#1E1E24]' : 'object-cover'
                      }`}
                      decoding="async"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#1E1E24]/85 text-[#F4FF7D] font-mono text-xs font-bold border border-white/10">
                      {step.step}
                    </span>
                    <span className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-[#F4FF7D] text-[#1E1E24] flex items-center justify-center">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="px-4 py-3 border-t border-white/10">
                    <p className="font-display font-semibold text-sm text-white">
                      {step.label[lang]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 2. CUSTOM STICKER PACK */}
          <div className="space-y-6 pt-4 border-t border-white/12">
            <div>
              <h4 className="heading-tight text-2xl sm:text-3xl font-extrabold text-white">
                {UI_COPY.aiLab.stickerTitle[lang]}
              </h4>
              <p className="text-sm sm:text-base text-white/65 mt-1">
                {UI_COPY.aiLab.stickerSub[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <button
                type="button"
                onClick={() => onOpenLightbox(aiLightboxGallery, 4)}
                className="lg:col-span-8 group relative rounded-2xl overflow-hidden border border-white/10 bg-[#F4FF7D] cursor-pointer"
              >
                <img
                  src={AI_EXPLORATION_DATA.stickersGrid}
                  alt="Custom WhatsApp Sticker Pack Character Sheet"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  decoding="async"
                />
                <span className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-lg bg-[#1E1E24] text-[#F4FF7D] text-xs font-semibold inline-flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5" />
                  Zoom
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenLightbox(aiLightboxGallery, 5)}
                className="lg:col-span-4 group relative rounded-2xl overflow-hidden border border-white/10 bg-[#26262E] flex items-center justify-center p-3 cursor-pointer"
              >
                <img
                  src={AI_EXPLORATION_DATA.stickersChat}
                  alt="Custom Sticker Pack Live in WhatsApp"
                  className="max-h-[420px] w-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                  decoding="async"
                />
                <span className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-lg bg-[#F4FF7D] text-[#1E1E24] text-xs font-semibold inline-flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5" />
                  Zoom
                </span>
              </button>
            </div>
          </div>

          {/* 3 & 4. POSTER & MUSIC + ARTWORK */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/12">
            {/* Poster */}
            <div className="rounded-2xl bg-[#26262E] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4FF7D] mb-2">
                  Poster Design
                </p>
                <h4 className="heading-tight text-2xl font-extrabold text-white">
                  {UI_COPY.aiLab.posterTitle[lang]}
                </h4>
                <p className="text-sm text-white/65 mt-1.5 leading-relaxed">
                  {UI_COPY.aiLab.posterSub[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(aiLightboxGallery, 6)}
                className="group relative rounded-xl overflow-hidden bg-[#141418] border border-white/10 cursor-pointer"
              >
                <img
                  src={AI_EXPLORATION_DATA.posterHariSantri}
                  alt="Hari Santri 2026 Poster"
                  className="w-full max-h-[440px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.02]"
                  decoding="async"
                />
                <span className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 rounded-full bg-[#F4FF7D] text-[#1E1E24] flex items-center justify-center">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
            </div>

            {/* Music + Artwork */}
            <div className="rounded-2xl bg-[#26262E] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4FF7D] mb-2">
                  Audio & Cover Direction
                </p>
                <h4 className="heading-tight text-2xl font-extrabold text-white">
                  {UI_COPY.aiLab.musicTitle[lang]}
                </h4>
                <p className="text-sm text-white/65 mt-1.5 leading-relaxed">
                  {UI_COPY.aiLab.musicSub[lang]}
                </p>
              </div>

              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(aiLightboxGallery, 7)}
                  className="group relative block w-full rounded-xl overflow-hidden bg-[#141418] border border-white/10 cursor-pointer"
                >
                  <img
                    src={AI_EXPLORATION_DATA.musicArtwork}
                    alt="The Last Boulevard Cover Artwork"
                    className="w-full max-h-[380px] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    decoding="async"
                  />
                </button>

                <a
                  id="ai-listen-track-btn"
                  href={AI_EXPLORATION_DATA.musicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F4FF7D] hover:bg-[#EAF852] text-[#1E1E24] font-bold text-sm transition-colors"
                >
                  <Disc3 className="w-4 h-4" />
                  <span>{UI_COPY.aiLab.listenCta[lang]} — The Last Boulevard</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
