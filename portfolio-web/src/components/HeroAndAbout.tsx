import React from 'react'
import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react'
import {
  AI_TOOLS,
  CORE_TOOLS,
  type Lang,
  PROFILE,
  SERVICES,
  UI_COPY,
} from '../data/portfolio'
import { Sparkle } from './BrandMarks'

interface HeroAndAboutProps {
  lang: Lang
}

export const HeroAndAbout: React.FC<HeroAndAboutProps> = ({ lang }) => {
  const tocItems = [
    { num: '01', href: '#brand-sync', label: UI_COPY.brandSync.chapterTitle[lang] },
    { num: '02', href: '#content-design', label: UI_COPY.contentDesign.chapterTitle[lang] },
    { num: '03', href: '#ai-lab', label: UI_COPY.aiLab.chapterTitle[lang] },
  ]

  return (
    <div id="top">
      {/* 1. UNIFIED HERO & ABOUT — 1-SCREEN EDITORIAL INTRO WITH ILLUSTRATED PORTRAIT */}
      <section id="about" className="bg-white border-b border-[#1E1E24]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-8 lg:pt-10 pb-10 sm:pb-12 lg:pb-14">
          {/* Editorial top metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-[#52525B] mb-6 sm:mb-8">
            <span className="font-semibold text-[#1E1E24]">{UI_COPY.hero.eyebrow[lang]}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#1E1E24]" />
              {PROFILE.location}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center">
            {/* Left: Greeting, Name, Roles, Bio, Operational Reliability & CTAs */}
            <div className="md:col-span-7 space-y-4 sm:space-y-5">
              {/* Mobile Editorial Profile Header Row (Text Left + Compact Portrait Right) */}
              <div className="flex items-center justify-between gap-4 md:block">
                <div className="min-w-0 space-y-2 sm:space-y-3">
                  {/* Role strip */}
                  <p className="text-[11px] sm:text-sm font-semibold text-[#52525B] flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5">
                    {PROFILE.roles.map((role, i) => (
                      <React.Fragment key={role}>
                        <span>{role}</span>
                        {i < PROFILE.roles.length - 1 && (
                          <span className="text-[#1E1E24]/30">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </p>

                  {/* Main H1 Greeting & Name */}
                  <h1 className="space-y-0.5 sm:space-y-1">
                    <span className="block display-tight text-3xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-[#1E1E24]">
                      {UI_COPY.hero.greeting[lang]}
                    </span>
                    <span className="block heading-tight text-xl sm:text-3xl lg:text-[2.5rem] font-semibold text-[#1E1E24]">
                      {UI_COPY.hero.introTitle[lang]}
                    </span>
                  </h1>
                </div>

                {/* Compact Illustrated Portrait on Mobile Only (Right of Greeting) */}
                <div className="md:hidden shrink-0 w-[104px] h-[104px] sm:w-[124px] sm:h-[124px] rounded-2xl overflow-hidden border border-[#1E1E24]/12 bg-white shadow-xs">
                  <img
                    src={PROFILE.portraitIllustrated}
                    alt="Dwiyana Dharmayasa illustrated portrait"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Lead + Bio */}
              <p className="text-sm sm:text-lg font-medium text-[#1E1E24] leading-relaxed">
                {UI_COPY.hero.lead[lang]}
              </p>

              <p className="text-xs sm:text-base text-[#52525B] leading-relaxed">
                {UI_COPY.hero.bio[lang]}
              </p>

              {/* Compact Operational Reliability block */}
              <div className="surface-paper rounded-xl p-3.5 sm:p-4 border border-[#1E1E24]/10">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1E1E24] mb-1">
                  <Sparkle className="w-3.5 h-3.5" color="#1E1E24" />
                  <span>{UI_COPY.hero.workingEdgeLabel[lang]}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                  {UI_COPY.hero.workingEdgeBody[lang]}
                </p>
              </div>

              {/* Primary CTAs */}
              <div className="pt-2 border-t border-[#1E1E24]/10 flex flex-wrap items-center gap-2.5">
                <a
                  id="hero-explore-btn"
                  href="#brand-sync"
                  className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#2F2F38] text-[#F4FF7D] font-semibold text-xs sm:text-sm transition-colors"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <ArrowDownRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
                <a
                  id="hero-contact-btn"
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-lg bg-[#F4FF7D] hover:bg-[#EAF852] text-[#1E1E24] font-semibold text-xs sm:text-sm border border-[#1E1E24]/15 transition-colors"
                >
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              </div>
            </div>

            {/* Right (Tablet & Desktop): Large Illustrated Mascot Portrait */}
            <div className="hidden md:flex md:col-span-5 justify-end">
              <div className="relative w-full max-w-full lg:max-w-[430px] aspect-square rounded-2xl overflow-hidden border border-[#1E1E24]/10 bg-white">
                <img
                  src={PROFILE.portraitIllustrated}
                  alt="Dwiyana Dharmayasa illustrated portrait"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SLIM DARK INDEX BAND */}
      <section className="bg-[#1E1E24] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-7 sm:py-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F4FF7D] font-semibold mb-1.5">
                <Sparkle className="w-3.5 h-3.5" color="#F4FF7D" />
                <span>Index</span>
              </div>
              <h2 className="heading-tight text-2xl sm:text-3xl font-bold text-white">
                {UI_COPY.hero.tocTitle[lang]}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/12 border-y border-white/12">
              {tocItems.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  className="group py-3 sm:py-3.5 flex items-center justify-between gap-4 transition-colors hover:text-[#F4FF7D]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#F4FF7D]">
                      {item.num}
                    </span>
                    <span className="font-display text-base sm:text-xl font-semibold tracking-[-0.02em]">
                      {item.label}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-white/50 group-hover:text-[#F4FF7D] group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPACT 2-COLUMN CAPABILITIES & TOOLS */}
      <section className="surface-paper py-10 sm:py-14 border-b border-[#1E1E24]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: What I Do — 8 numbered services */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h2 className="heading-tight text-3xl sm:text-4xl font-extrabold text-[#1E1E24]">
                  {UI_COPY.capabilities.titleBold[lang]}{' '}
                  <span className="font-medium text-[#52525B]">
                    {UI_COPY.capabilities.titleRegular[lang]}
                  </span>
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed max-w-2xl">
                  {UI_COPY.capabilities.description[lang]}
                </p>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t border-[#1E1E24]/12">
                {SERVICES.map((service, idx) => (
                  <li
                    key={service.en}
                    className="py-3 border-b border-[#1E1E24]/10 flex items-baseline gap-3"
                  >
                    <span className="font-mono text-xs font-semibold text-[#71717A] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base text-[#1E1E24]">
                      {service[lang]}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: Tools I'm Fluent In */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#1E1E24]/10 p-5 sm:p-6 space-y-5">
              <div>
                <h3 className="heading-tight text-2xl sm:text-3xl font-extrabold text-[#1E1E24]">
                  {UI_COPY.capabilities.toolsTitleBold[lang]}{' '}
                  <span className="font-medium text-[#52525B]">
                    {UI_COPY.capabilities.toolsTitleRegular[lang]}
                  </span>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#52525B] leading-relaxed">
                  {UI_COPY.capabilities.toolsNote[lang]}
                </p>
              </div>

              <div className="space-y-4 pt-1">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#71717A] mb-2.5">
                    {UI_COPY.capabilities.toolsGroupCore[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {CORE_TOOLS.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-lg bg-[#F6F6F3] border border-[#1E1E24]/10 text-xs sm:text-sm font-semibold text-[#1E1E24]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1E1E24]/8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#71717A] mb-2.5">
                    {UI_COPY.capabilities.toolsGroupAi[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {AI_TOOLS.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-lg bg-[#1E1E24] text-[#F4FF7D] text-xs sm:text-sm font-semibold"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
