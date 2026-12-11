import React, { useMemo, useState } from 'react'
import { ArrowUpRight, Layers, Play } from 'lucide-react'
import {
  type BrandKey,
  CONTENT_METRICS,
  CONTENT_WORKFLOW,
  type Lang,
  LONG_VIDEO_SERIES,
  SHORT_VIDEOS,
  STATIC_PROJECTS,
  type StaticProject,
  UI_COPY,
} from '../data/portfolio'
import { ChapterBanner } from './BrandMarks'

type FormatFilter = 'all' | 'static' | 'reels' | 'youtube'
type BrandFilter = 'all' | BrandKey

interface ContentDesignSectionProps {
  lang: Lang
  onSelectProject: (project: StaticProject) => void
}

export const ContentDesignSection: React.FC<ContentDesignSectionProps> = ({
  lang,
  onSelectProject,
}) => {
  const [format, setFormat] = useState<FormatFilter>('all')
  const [brand, setBrand] = useState<BrandFilter>('all')

  const filteredStatic = useMemo(() => {
    if (format !== 'all' && format !== 'static') return []
    return STATIC_PROJECTS.filter((p) => brand === 'all' || p.brand === brand)
  }, [format, brand])

  const filteredReels = useMemo(() => {
    if (format !== 'all' && format !== 'reels') return []
    return SHORT_VIDEOS.filter((v) => brand === 'all' || v.brand === brand)
  }, [format, brand])

  const showYoutube = useMemo(() => {
    if (format !== 'all' && format !== 'youtube') return false
    return brand === 'all' || LONG_VIDEO_SERIES.brand === brand
  }, [format, brand])

  const hasResults = filteredStatic.length > 0 || filteredReels.length > 0 || showYoutube

  const formatButtons: { key: FormatFilter; label: string; count: number }[] = [
    { key: 'all', label: UI_COPY.contentDesign.filterAll[lang], count: STATIC_PROJECTS.length + SHORT_VIDEOS.length + 1 },
    { key: 'static', label: UI_COPY.contentDesign.filterStatic[lang], count: STATIC_PROJECTS.length },
    { key: 'reels', label: UI_COPY.contentDesign.filterReels[lang], count: SHORT_VIDEOS.length },
    { key: 'youtube', label: UI_COPY.contentDesign.filterYoutube[lang], count: 1 },
  ]

  const brandButtons: { key: BrandFilter; label: string }[] = [
    { key: 'all', label: UI_COPY.contentDesign.allBrands[lang] },
    { key: 'Yayasan Tawakkal', label: 'Yayasan Tawakkal' },
    { key: 'PT. Daker Jaya Abadi', label: 'PT. Daker Jaya Abadi' },
    { key: "Pap's Gym", label: "Pap's Gym" },
  ]

  return (
    <section aria-labelledby="content-design-heading">
      <ChapterBanner
        id="content-design"
        number={UI_COPY.contentDesign.chapterNum}
        title={UI_COPY.contentDesign.chapterTitle[lang]}
      />

      <div className="bg-white py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          {/* Headline + Metrics Strip (Slide 16 — typo fixed to satisfaction rate) */}
          <div className="space-y-8">
            <div className="max-w-3xl space-y-4">
              <h3
                id="content-design-heading"
                className="heading-tight text-3xl sm:text-5xl font-extrabold text-[#1E1E24]"
              >
                {UI_COPY.contentDesign.headline[lang]}
              </h3>
              <p className="text-base sm:text-lg text-[#52525B] leading-relaxed">
                {UI_COPY.contentDesign.lead[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CONTENT_METRICS.map((metric) => (
                <div
                  key={metric.value}
                  className={`rounded-2xl p-6 sm:p-7 border ${
                    metric.highlight
                      ? 'bg-[#F4FF7D] border-[#1E1E24]/15'
                      : 'surface-paper border-[#1E1E24]/10'
                  }`}
                >
                  <p className="display-tight text-4xl sm:text-5xl font-extrabold text-[#1E1E24]">
                    {metric.value}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-[#1E1E24]/80 leading-snug">
                    {metric.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Step Content Production Workflow (Slide 17) */}
          <div className="pt-8 border-t border-[#1E1E24]/10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-5">
              {UI_COPY.contentDesign.workflowTitle[lang]}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CONTENT_WORKFLOW.map((step) => (
                <div
                  key={step.step}
                  className="bg-white rounded-xl border border-[#1E1E24]/10 p-5 sm:p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#52525B] bg-[#F6F6F3] px-2.5 py-1 rounded">
                      {step.objective[lang]}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#71717A]">{step.step}</span>
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#1E1E24]">
                    {step.title[lang]}
                  </h4>
                  <p className="text-sm text-[#52525B] leading-relaxed">{step.desc[lang]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dual Filter Bar: Format + Brand */}
          <div className="sticky top-[4.1rem] z-30 -mx-5 sm:-mx-8 lg:-mx-12 px-5 sm:px-8 lg:px-12 py-4 bg-white/95 backdrop-blur-md border-y border-[#1E1E24]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Format Tabs */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by format">
              {formatButtons.map((btn) => {
                const active = format === btn.key
                return (
                  <button
                    key={btn.key}
                    id={`filter-format-${btn.key}`}
                    type="button"
                    onClick={() => setFormat(btn.key)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1E1E24] text-[#F4FF7D]'
                        : 'bg-[#F6F6F3] text-[#52525B] hover:text-[#1E1E24]'
                    }`}
                  >
                    {btn.label}{' '}
                    <span className={active ? 'text-[#F4FF7D]/80' : 'text-[#71717A]'}>
                      ({btn.count})
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Brand Filter */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by brand">
              {brandButtons.map((btn) => {
                const active = brand === btn.key
                return (
                  <button
                    key={btn.key}
                    id={`filter-brand-${btn.key.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    type="button"
                    onClick={() => setBrand(btn.key)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F4FF7D] border-[#1E1E24]/25 text-[#1E1E24]'
                        : 'bg-white border-[#1E1E24]/12 text-[#52525B] hover:border-[#1E1E24]/30 hover:text-[#1E1E24]'
                    }`}
                  >
                    {btn.label}
                  </button>
                )
              })}
            </div>
          </div>

          {!hasResults && (
            <div className="surface-paper rounded-2xl p-10 text-center text-[#52525B] border border-[#1E1E24]/10">
              <p className="text-base font-medium">{UI_COPY.contentDesign.emptyFilter[lang]}</p>
            </div>
          )}

          {/* STATIC DESIGN GALLERY */}
          {filteredStatic.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-xl sm:text-2xl text-[#1E1E24]">
                  {UI_COPY.contentDesign.filterStatic[lang]}
                </h4>
                <span className="font-mono text-xs text-[#71717A]">
                  {filteredStatic.length} {lang === 'en' ? 'projects' : 'proyek'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStatic.map((project) => {
                  const isWide = project.aspectHint === 'wide'
                  return (
                    <article
                      key={project.id}
                      className={`group rounded-2xl border border-[#1E1E24]/12 bg-white overflow-hidden flex flex-col editorial-card ${
                        isWide ? 'md:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      <button
                        id={`project-card-${project.id}`}
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left flex flex-col flex-1 cursor-pointer focus:outline-none"
                      >
                        {/* Visual Frame */}
                        <div className="relative bg-[#F6F6F3] p-4 sm:p-5 flex items-center justify-center overflow-hidden min-h-[220px] sm:min-h-[250px]">
                          {project.slides && project.slides.length > 1 ? (
                            <div className="grid grid-cols-3 gap-2 w-full">
                              {project.slides.map((s, idx) => (
                                <img
                                  key={idx}
                                  src={s}
                                  alt={`${project.title[lang]} slide ${idx + 1}`}
                                  className="w-full aspect-square object-cover rounded-lg shadow-sm"
                                  decoding="async"
                                />
                              ))}
                            </div>
                          ) : (
                            <img
                              src={project.coverImage}
                              alt={project.title[lang]}
                              className="w-full max-h-60 object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                              decoding="async"
                            />
                          )}

                          {project.slides && project.slides.length > 1 && (
                            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1E1E24]/85 text-[#F4FF7D] text-[11px] font-semibold">
                              <Layers className="w-3 h-3" />
                              {project.slides.length} Slides
                            </span>
                          )}
                        </div>

                        {/* Metadata */}
                        <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-bold text-[#1E1E24]">{project.brand}</span>
                              <span className="text-[#71717A]">{project.tag[lang]}</span>
                            </div>
                            <h5 className="font-display font-bold text-lg text-[#1E1E24] group-hover:underline decoration-[#1E1E24]/40 underline-offset-4">
                              {project.title[lang]}
                            </h5>
                            <p className="text-sm text-[#52525B] line-clamp-2 leading-relaxed">
                              {project.summary[lang]}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#1E1E24]/8 flex items-center justify-between text-xs font-semibold text-[#1E1E24]">
                            <span className="truncate pr-2 text-[#52525B] font-normal">
                              {project.role[lang]}
                            </span>
                            <span className="inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                              {UI_COPY.contentDesign.inspectWork[lang]}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </button>
                    </article>
                  )
                })}
              </div>
            </div>
          )}

          {/* SHORT-FORM VIDEO REELS (9:16) */}
          {filteredReels.length > 0 && (
            <div className="space-y-6 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-display font-bold text-xl sm:text-2xl text-[#1E1E24]">
                    {UI_COPY.contentDesign.filterReels[lang]}
                  </h4>
                  <p className="text-sm text-[#52525B] mt-0.5">
                    {lang === 'en'
                      ? 'Instagram Reels crafted for retention and +20% average monthly growth.'
                      : 'Instagram Reels dirancang untuk retensi dan rata-rata pertumbuhan bulanan +20%.'}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#71717A]">9:16 Vertical</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredReels.map((video) => (
                  <article
                    key={video.id}
                    className="rounded-2xl border border-[#1E1E24]/12 bg-white p-4 flex gap-4 items-stretch editorial-card"
                  >
                    {/* 9:16 Thumbnail */}
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative w-28 sm:w-32 shrink-0 rounded-xl overflow-hidden bg-[#1E1E24]"
                    >
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover aspect-[9/16] transition-transform duration-300 group-hover:scale-105"
                        decoding="async"
                      />
                      <span className="absolute inset-0 bg-[#1E1E24]/25 group-hover:bg-[#1E1E24]/45 transition-colors flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-[#F4FF7D] text-[#1E1E24] flex items-center justify-center shadow-md">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </span>
                      </span>
                    </a>

                    {/* Details */}
                    <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A]">
                          {video.brand} · {video.tag[lang]}
                        </p>
                        <h5 className="font-display font-bold text-base sm:text-lg text-[#1E1E24] leading-snug">
                          {video.title}
                        </h5>
                        <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                          {video.content[lang]}
                        </p>
                        <p className="text-xs text-[#71717A] pt-1">
                          <strong className="text-[#1E1E24]">
                            {UI_COPY.contentDesign.roleLabel[lang]}:
                          </strong>{' '}
                          {video.role[lang]}
                        </p>
                      </div>

                      <div className="pt-3">
                        <a
                          id={`watch-${video.id}`}
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1E1E24] hover:bg-[#32323D] text-[#F4FF7D] text-xs font-semibold transition-colors"
                        >
                          <span>{UI_COPY.contentDesign.watchVideo[lang]}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* LONG-FORM YOUTUBE (16:9) */}
          {showYoutube && (
            <div className="pt-4">
              <div className="surface-paper rounded-2xl border border-[#1E1E24]/12 p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B]">
                      {LONG_VIDEO_SERIES.brand} · {LONG_VIDEO_SERIES.tag[lang]}
                    </p>
                    <h4 className="heading-tight text-2xl sm:text-3xl font-extrabold text-[#1E1E24] mt-1">
                      {LONG_VIDEO_SERIES.title}
                    </h4>
                  </div>

                  <a
                    id="watch-fitrah-series"
                    href={LONG_VIDEO_SERIES.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1E1E24] hover:bg-[#32323D] text-[#F4FF7D] text-sm font-semibold transition-colors shrink-0"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{UI_COPY.contentDesign.watchSeries[lang]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* 2 High-CTR Episode Thumbnails side-by-side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {LONG_VIDEO_SERIES.thumbnails.map((thumb) => (
                    <a
                      key={thumb.label}
                      href={LONG_VIDEO_SERIES.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative rounded-xl overflow-hidden border border-[#1E1E24]/12 bg-[#1E1E24]"
                    >
                      <img
                        src={thumb.image}
                        alt={thumb.label}
                        className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-[#1E1E24]/0 group-hover:bg-[#1E1E24]/35 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-12 h-12 rounded-full bg-[#F4FF7D] text-[#1E1E24] flex items-center justify-center shadow-lg">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                      <div className="bg-white px-4 py-2.5 border-t border-[#1E1E24]/8">
                        <p className="text-xs sm:text-sm font-semibold text-[#1E1E24]">
                          {thumb.label}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm text-[#52525B]">
                  <p className="leading-relaxed">{LONG_VIDEO_SERIES.content[lang]}</p>
                  <p className="leading-relaxed">
                    <strong className="text-[#1E1E24]">
                      {UI_COPY.contentDesign.roleLabel[lang]}:
                    </strong>{' '}
                    {LONG_VIDEO_SERIES.role[lang]}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
