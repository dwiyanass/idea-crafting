import React, { useState } from 'react'
import { Check, Copy, Maximize2 } from 'lucide-react'
import { BRAND_SYNC_DATA, type Lang, UI_COPY } from '../data/portfolio'
import { ChapterBanner, Sparkle } from './BrandMarks'
import type { LightboxImage } from './LightboxAndModal'

type BrandSyncTab = 'identity' | 'strategy' | 'channels' | 'templates'

interface BrandSyncSectionProps {
  lang: Lang
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void
}

export const BrandSyncSection: React.FC<BrandSyncSectionProps> = ({ lang, onOpenLightbox }) => {
  const [activeTab, setActiveTab] = useState<BrandSyncTab>('identity')
  const [copiedHex, setCopiedHex] = useState<string | null>(null)

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {})
    setCopiedHex(hex)
    window.setTimeout(() => setCopiedHex(null), 1600)
  }

  const tabs: { key: BrandSyncTab; label: string }[] = [
    { key: 'identity', label: UI_COPY.brandSync.tabs.identity[lang] },
    { key: 'strategy', label: UI_COPY.brandSync.tabs.strategy[lang] },
    { key: 'channels', label: UI_COPY.brandSync.tabs.channels[lang] },
    { key: 'templates', label: UI_COPY.brandSync.tabs.templates[lang] },
  ]

  const templateLightboxImages: LightboxImage[] = BRAND_SYNC_DATA.templates.map((t) => ({
    src: t.image,
    title: t.title[lang],
    subtitle: `${t.unit} Tawakkal · ${t.category[lang]}`,
  }))

  return (
    <section aria-labelledby="brand-sync-heading">
      <ChapterBanner
        id="brand-sync"
        number={UI_COPY.brandSync.chapterNum}
        title={UI_COPY.brandSync.chapterTitle[lang]}
      />

      <div className="bg-white py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Case Study Overview Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[#1E1E24]/10">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B]">
                Featured Case Study · Yayasan Tawakkal
              </p>
              <h3
                id="brand-sync-heading"
                className="heading-tight text-3xl sm:text-5xl font-extrabold text-[#1E1E24]"
              >
                {UI_COPY.brandSync.caseHeadline[lang]}
              </h3>
              <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-2xl">
                {UI_COPY.brandSync.caseLead[lang]}
              </p>

              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                {UI_COPY.brandSync.deliverables.map((item) => (
                  <li
                    key={item.en}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E1E24]"
                  >
                    <Sparkle className="w-3.5 h-3.5 shrink-0" color="#1E1E24" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-2xl surface-paper border border-[#1E1E24]/10 p-8 sm:p-10 flex items-center justify-center">
                <img
                  src={BRAND_SYNC_DATA.mainLogo}
                  alt="Yayasan Tawakkal Main Unified Logo"
                  className="w-full max-h-36 object-contain"
                />
              </div>
            </div>
          </div>

          {/* Interactive 4-Tab Explorer */}
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Yayasan Tawakkal Brand Sync Tabs"
              className="flex flex-wrap gap-2 pb-8"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.key
                return (
                  <button
                    key={tab.key}
                    id={`brandsync-tab-${tab.key}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1E1E24] text-[#F4FF7D]'
                        : 'bg-[#F6F6F3] text-[#52525B] hover:text-[#1E1E24] hover:bg-[#EDEDEA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* TAB 1: VISUAL IDENTITY SYSTEM */}
            {activeTab === 'identity' && (
              <div className="space-y-12 animate-fade-up">
                {/* 5 Unit Logos */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-5">
                    {UI_COPY.brandSync.unitLogosLabel[lang]}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {BRAND_SYNC_DATA.unitLogos.map((unit) => (
                      <div
                        key={unit.id}
                        className="bg-white rounded-xl border border-[#1E1E24]/10 p-5 flex flex-col items-center justify-center text-center"
                      >
                        <img
                          src={unit.image}
                          alt={unit.name}
                          className="h-28 sm:h-32 w-auto object-contain"
                          decoding="async"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Color System */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                    <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A]">
                      {UI_COPY.brandSync.colorSystemLabel[lang]}
                    </h4>
                    <span className="text-xs text-[#71717A]">
                      {UI_COPY.brandSync.colorHint[lang]}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                    {BRAND_SYNC_DATA.colors.map((swatch) => {
                      const isCopied = copiedHex === swatch.hex
                      return (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => handleCopyHex(swatch.hex)}
                          style={{ backgroundColor: swatch.hex }}
                          className={`group rounded-xl p-5 min-h-[126px] flex flex-col justify-between text-left transition-transform duration-200 hover:-translate-y-1 cursor-pointer ${
                            swatch.textLight ? 'text-white' : 'text-[#1E1E24]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display font-bold text-base leading-tight">
                                {swatch.name}
                              </p>
                              <p className="text-xs opacity-80 mt-0.5">{swatch.unit}</p>
                            </div>
                            <span className="opacity-75 group-hover:opacity-100 transition-opacity">
                              {isCopied ? (
                                <Check className="w-4 h-4" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </span>
                          </div>
                          <p className="font-mono text-xs font-semibold tracking-wide mt-4">
                            {isCopied ? UI_COPY.brandSync.copied[lang] : swatch.hex}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Supergraphics */}
                <div className="surface-paper rounded-2xl border border-[#1E1E24]/10 p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="md:max-w-xs">
                      <h4 className="font-display font-bold text-xl text-[#1E1E24]">
                        {UI_COPY.brandSync.supergraphicsLabel[lang]}
                      </h4>
                      <p className="text-sm text-[#52525B] mt-1.5 leading-relaxed">
                        {UI_COPY.brandSync.supergraphicsSub[lang]}
                      </p>
                    </div>
                    <div className="flex-1 bg-white rounded-xl p-4 sm:p-6 border border-[#1E1E24]/8">
                      <img
                        src={BRAND_SYNC_DATA.supergraphicsStrip}
                        alt="Yayasan Tawakkal Supergraphics Elements"
                        className="w-full max-h-32 object-contain"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: STRATEGY & EXECUTION PLAN */}
            {activeTab === 'strategy' && (
              <div className="space-y-10 animate-fade-up">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-4">
                    {UI_COPY.brandSync.objectiveLabel[lang]}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {BRAND_SYNC_DATA.objectives.map((obj) => (
                      <div
                        key={obj.badge.en}
                        className="bg-white rounded-xl border border-[#1E1E24]/12 p-6"
                      >
                        <span className="inline-block px-3 py-1 rounded-md bg-[#F4FF7D] text-[#1E1E24] font-display font-bold text-xs mb-3">
                          {obj.badge[lang]}
                        </span>
                        <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                          {obj.desc[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-4">
                    {UI_COPY.brandSync.executionLabel[lang]}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {BRAND_SYNC_DATA.executionSteps.map((step) => (
                      <div
                        key={step.step}
                        className="surface-paper rounded-xl border border-[#1E1E24]/10 p-6 space-y-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-[#1E1E24] text-[#F4FF7D] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                            {step.step}
                          </span>
                          <h5 className="font-display font-bold text-base text-[#1E1E24]">
                            {step.title[lang]}
                          </h5>
                        </div>
                        <p className="text-sm text-[#52525B] leading-relaxed">{step.desc[lang]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: 5 INSTAGRAM CHANNELS */}
            {activeTab === 'channels' && (
              <div className="space-y-6 animate-fade-up">
                <p className="text-sm sm:text-base text-[#52525B] max-w-2xl">
                  {UI_COPY.brandSync.channelsLead[lang]}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {BRAND_SYNC_DATA.igChannels.map((ch) => (
                    <div
                      key={ch.id}
                      className="rounded-2xl overflow-hidden border border-[#1E1E24]/12 bg-[#0F1115] editorial-card"
                    >
                      <img
                        src={ch.image}
                        alt={`${ch.unit} Instagram profile (${ch.handle})`}
                        className="w-full h-auto block"
                        decoding="async"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: SYSTEM RULES & 12 TEMPLATES SHOWCASE */}
            {activeTab === 'templates' && (
              <div className="space-y-12 animate-fade-up">
                {/* System Rules + Featured Poster */}
                <div className="surface-paper rounded-2xl border border-[#1E1E24]/10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <img
                      src={BRAND_SYNC_DATA.featuredSystemImage}
                      alt="KB-RA Tawakkal Consistent Design Template Example"
                      className="w-full max-w-sm mx-auto rounded-xl shadow-md"
                      decoding="async"
                    />
                  </div>
                  <div className="lg:col-span-7 space-y-6">
                    <h4 className="heading-tight text-2xl sm:text-3xl font-extrabold text-[#1E1E24]">
                      {UI_COPY.brandSync.systemRulesTitle[lang]}
                    </h4>
                    <div className="space-y-4">
                      {BRAND_SYNC_DATA.systemRules.map((rule, idx) => (
                        <div
                          key={rule.title.en}
                          className="bg-white rounded-xl p-5 border border-[#1E1E24]/10"
                        >
                          <div className="flex items-center gap-2.5 mb-1.5">
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F4FF7D] text-[#1E1E24]">
                              0{idx + 1}
                            </span>
                            <h5 className="font-display font-bold text-base text-[#1E1E24]">
                              {rule.title[lang]}
                            </h5>
                          </div>
                          <p className="text-sm text-[#52525B] leading-relaxed">
                            {rule.desc[lang]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 12-Template Interactive Grid */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-[#1E1E24]">
                      {UI_COPY.brandSync.templatesGridTitle[lang]}
                    </h4>
                    <span className="text-xs text-[#71717A]">
                      {UI_COPY.brandSync.templatesHint[lang]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                    {BRAND_SYNC_DATA.templates.map((tpl, idx) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => onOpenLightbox(templateLightboxImages, idx)}
                        className="group relative rounded-xl overflow-hidden border border-[#1E1E24]/10 bg-[#F6F6F3] text-left editorial-card cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E1E24]"
                      >
                        <img
                          src={tpl.image}
                          alt={tpl.title[lang]}
                          className="w-full aspect-[4/5] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-[#1E1E24]/0 group-hover:bg-[#1E1E24]/45 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 rounded-full bg-[#F4FF7D] text-[#1E1E24] flex items-center justify-center">
                            <Maximize2 className="w-4 h-4" />
                          </span>
                        </div>
                        <div className="p-2.5 bg-white border-t border-[#1E1E24]/8">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A]">
                            {tpl.unit}
                          </p>
                          <p className="text-xs font-semibold text-[#1E1E24] truncate">
                            {tpl.title[lang]}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
