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
      {/* 1. MONUMENTAL EDITORIAL COVER (Slide 1 Homage) */}
      <section className="bg-white border-b border-[#1E1E24]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 lg:pt-14 pb-6 sm:pb-10">
          {/* Editorial top metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-[#52525B] mb-10 sm:mb-14">
            <span className="font-semibold text-[#1E1E24]">{UI_COPY.hero.eyebrow[lang]}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#1E1E24]" />
              {PROFILE.location}
            </span>
          </div>

          {/* Name, Roles & Quick Contact row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4 sm:mb-6">
            <div>
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#1E1E24]">
                {PROFILE.name}
              </p>
              <p className="mt-1.5 text-sm sm:text-base text-[#52525B] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {PROFILE.roles.map((role, i) => (
                  <React.Fragment key={role}>
                    <span>{role}</span>
                    {i < PROFILE.roles.length - 1 && (
                      <span className="text-[#1E1E24]/30">/</span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div className="text-left md:text-right text-sm text-[#52525B] space-y-0.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="block hover:text-[#1E1E24] transition-colors"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#1E1E24] transition-colors"
              >
                {PROFILE.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Iconic oversized tightly-tracked Portfolio wordmark */}
          <h1 className="display-tight font-extrabold text-[#1E1E24] text-[clamp(4.4rem,16.5vw,13.5rem)] select-none -ml-1 sm:-ml-2 pb-1">
            Portfolio
          </h1>
        </div>
      </section>

      {/* 2. HELLO / ABOUT SECTION (Slide 2 Homage + Working Edge) */}
      <section id="about" className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Clean Illustrated Portrait (from Slide 26 panel 4 — zero overlap!) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square rounded-2xl overflow-hidden border border-[#1E1E24]/10 bg-white">
                <img
                  src={PROFILE.portraitIllustrated}
                  alt="Dwiyana Dharmayasa illustrated portrait"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Editorial Intro Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="heading-tight text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#1E1E24]">
                  {UI_COPY.hero.greeting[lang]}
                </p>
                <p className="heading-tight text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1E1E24] mt-1">
                  {UI_COPY.hero.introTitle[lang]}
                </p>
              </div>

              <p className="text-lg sm:text-xl font-medium text-[#1E1E24] leading-relaxed">
                {UI_COPY.hero.lead[lang]}
              </p>

              <p className="text-base text-[#52525B] leading-relaxed">
                {UI_COPY.hero.bio[lang]}
              </p>

              {/* Subtle working-edge block highlighting CS / Operations / IT reliability */}
              <div className="surface-paper rounded-xl p-5 border border-[#1E1E24]/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#1E1E24] mb-1.5">
                  <Sparkle className="w-3.5 h-3.5" color="#1E1E24" />
                  <span>{UI_COPY.hero.workingEdgeLabel[lang]}</span>
                </div>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {UI_COPY.hero.workingEdgeBody[lang]}
                </p>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  id="hero-explore-btn"
                  href="#brand-sync"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1E1E24] hover:bg-[#2F2F38] text-[#F4FF7D] font-semibold text-sm sm:text-base transition-colors"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                  id="hero-contact-btn"
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#F4FF7D] hover:bg-[#EAF852] text-[#1E1E24] font-semibold text-sm sm:text-base border border-[#1E1E24]/15 transition-colors"
                >
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT YOU WILL FIND INSIDE — DARK INDEX BAND (Slide 6 Homage) */}
      <section className="bg-[#1E1E24] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F4FF7D] font-semibold mb-3">
                <Sparkle className="w-4 h-4" color="#F4FF7D" />
                <span>Index</span>
              </div>
              <h2 className="heading-tight text-3xl sm:text-4xl font-bold text-white">
                {UI_COPY.hero.tocTitle[lang]}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/15 border-y border-white/15">
              {tocItems.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  className="group py-5 flex items-center justify-between gap-4 transition-colors hover:text-[#F4FF7D]"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs sm:text-sm text-[#F4FF7D]">
                      {item.num}
                    </span>
                    <span className="font-display text-lg sm:text-2xl font-semibold tracking-[-0.02em]">
                      {item.label}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 shrink-0 text-white/50 group-hover:text-[#F4FF7D] group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CAPABILITIES & TOOLS (Slides 3 & 4) */}
      <section className="surface-paper py-16 sm:py-22 border-b border-[#1E1E24]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          {/* What I do */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="heading-tight text-4xl sm:text-5xl font-extrabold text-[#1E1E24]">
                {UI_COPY.capabilities.titleBold[lang]}
              </h2>
              <p className="heading-tight text-3xl sm:text-4xl font-medium text-[#52525B] mt-1">
                {UI_COPY.capabilities.titleRegular[lang]}
              </p>
              <p className="mt-5 text-base text-[#52525B] leading-relaxed">
                {UI_COPY.capabilities.description[lang]}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((service, idx) => (
                <div
                  key={service.en}
                  className="bg-white rounded-xl px-5 py-4 border border-[#1E1E24]/10 flex items-center justify-between gap-3"
                >
                  <span className="font-display font-bold text-base text-[#1E1E24]">
                    {service[lang]}
                  </span>
                  <span className="font-mono text-xs text-[#71717A]">
                    0{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools I'm fluent in */}
          <div className="pt-12 border-t border-[#1E1E24]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h3 className="heading-tight text-3xl sm:text-4xl font-extrabold text-[#1E1E24]">
                {UI_COPY.capabilities.toolsTitleBold[lang]}{' '}
                <span className="font-medium text-[#52525B]">
                  {UI_COPY.capabilities.toolsTitleRegular[lang]}
                </span>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
                {UI_COPY.capabilities.toolsNote[lang]}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#71717A] mb-3">
                  {UI_COPY.capabilities.toolsGroupCore[lang]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {CORE_TOOLS.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-2 rounded-lg bg-white border border-[#1E1E24]/12 text-sm font-semibold text-[#1E1E24]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#71717A] mb-3">
                  {UI_COPY.capabilities.toolsGroupAi[lang]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {AI_TOOLS.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-2 rounded-lg bg-[#1E1E24] text-[#F4FF7D] text-sm font-semibold"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
