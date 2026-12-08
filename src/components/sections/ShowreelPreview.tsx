import { useState } from 'react';
import { Play, X, Film, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { SHOWREEL_CHAPTERS } from '../../data/contentData';

export function ShowreelPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScreening, setIsScreening] = useState(false);

  const activeChapter = SHOWREEL_CHAPTERS[activeIndex];

  return (
    <section className="py-14 sm:py-22 md:py-32 bg-[#0A0A0A] text-[#FFFFFF] border-t border-[#0A0A0A]">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-8 sm:pb-12 border-b border-[#FFFFFF]/12">
          <div>
            <SectionLabel index="04" tone="light">
              SCREENING ROOM
            </SectionLabel>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#FFFFFF] mt-2 sm:mt-3 uppercase font-light tracking-tight">
              PERFORMANCE <span className="italic text-[#E5E5E5]">SHOWREEL</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 font-sans text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.22em] text-[#FFFFFF]/65 uppercase">
            <Film className="w-4 h-4 text-[#E5E5E5] shrink-0" />
            <span>STAGE &amp; SCREEN EXCERPTS</span>
          </div>
        </div>

        <div className="pt-8 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8">
            <div className="relative aspect-[4/3] sm:aspect-video w-full bg-[#12100E] border border-[#FFFFFF]/15 overflow-hidden group shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeChapter.id}
                  src={activeChapter.thumbnail}
                  alt={activeChapter.alt}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 0.52, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover object-[center_25%] group-hover:scale-105 transition-transform duration-1000"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-[#12100E]/35 to-[#12100E]/30" />

              {!isScreening ? (
                <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-10">
                  <div className="flex items-center justify-between font-sans text-[10px] tracking-[0.22em] uppercase text-[#FFFFFF]/75">
                    <span>CHAPTER {activeChapter.number}</span>
                    <span>{activeChapter.duration}</span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center gap-3.5 sm:gap-5">
                    {activeChapter.videoUrl ? (
                      <a
                        href={activeChapter.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-16 h-16 sm:w-24 sm:h-24 rounded-full border border-[#E5E5E5] bg-[#0A0A0A]/80 text-[#E5E5E5] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#0A0A0A] hover:border-[#0A0A0A] hover:text-[#FFFFFF]"
                        aria-label={`Watch ${activeChapter.title} on YouTube`}
                      >
                        <Play className="w-6 h-6 sm:w-9 sm:h-9 ml-1 fill-current" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsScreening(true)}
                        className="w-16 h-16 sm:w-24 sm:h-24 rounded-full border border-[#E5E5E5] bg-[#0A0A0A]/80 text-[#E5E5E5] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#0A0A0A] hover:border-[#0A0A0A] hover:text-[#FFFFFF] cursor-pointer"
                        aria-label={`Preview ${activeChapter.title}`}
                      >
                        <Play className="w-6 h-6 sm:w-9 sm:h-9 ml-1 fill-current" />
                      </button>
                    )}

                    <div className="space-y-1">
                      <span className="font-serif text-xl sm:text-4xl text-[#FFFFFF] uppercase block font-light">
                        {activeChapter.title}
                      </span>
                      <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.22em] text-[#E5E5E5] uppercase block">
                        {activeChapter.category}
                      </span>
                    </div>
                  </div>

                  <div className="font-sans text-xs text-[#FFFFFF]/75 max-w-lg mx-auto text-center line-clamp-2 sm:line-clamp-none">
                    {activeChapter.description}
                  </div>
                </div>
              ) : (
                <div className="relative z-10 h-full flex items-center justify-center p-4 sm:p-10 bg-[#12100E]/92 backdrop-blur-sm overflow-y-auto">
                  <div className="max-w-lg w-full border border-[#FFFFFF]/15 bg-[#0A0A0A] p-5 sm:p-8 space-y-4 sm:space-y-5 text-left">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#E5E5E5]">
                          PERFORMANCE ARCHIVE · CH. {activeChapter.number}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF] mt-1">
                          {activeChapter.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsScreening(false)}
                        className="p-2.5 text-[#FFFFFF]/70 hover:text-[#FFFFFF] border border-[#FFFFFF]/15 cursor-pointer"
                        aria-label="Close screener preview"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[#FFFFFF]/75 leading-relaxed">
                      {activeChapter.description} Direct self-tapes and full scene screeners are available upon casting request.
                    </p>

                    <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                      <Button
                        to="/contact"
                        variant="sienna"
                        className="w-full sm:w-auto"
                        ariaLabel="Request full screener"
                      >
                        REQUEST FULL SCREENER →
                      </Button>
                      <button
                        type="button"
                        onClick={() => setIsScreening(false)}
                        className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#FFFFFF]/70 hover:text-[#E5E5E5] py-2 cursor-pointer"
                      >
                        RETURN TO FRAME
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <span className="block font-sans text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#FFFFFF]/60">
              SELECT REEL CHAPTER
            </span>

            <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-3 lg:gap-0 lg:divide-y lg:divide-[#FFFFFF]/12 lg:border-y lg:border-[#FFFFFF]/12 -mx-5 px-5 lg:mx-0 lg:px-0 no-scrollbar">
              {SHOWREEL_CHAPTERS.map((chapter, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsScreening(false);
                    }}
                    className={`snap-start shrink-0 w-[76vw] sm:w-[280px] lg:w-full text-left py-4 sm:py-5 px-4 transition-colors cursor-pointer flex items-start justify-between gap-4 border lg:border-0 border-[#FFFFFF]/12 ${
                      isSelected
                        ? 'bg-[#FFFFFF]/10 border-[#E5E5E5]/60'
                        : 'bg-[#FFFFFF]/[0.02] lg:bg-transparent hover:bg-[#FFFFFF]/5'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5 font-sans text-[10px] tracking-[0.22em] uppercase">
                        <span className={isSelected ? 'text-[#E5E5E5]' : 'text-[#FFFFFF]/50'}>
                          {chapter.number}
                        </span>
                        <span className="text-[#FFFFFF]/50">·</span>
                        <span className="text-[#FFFFFF]/65">{chapter.category}</span>
                      </div>
                      <div
                        className={`font-serif text-lg sm:text-2xl ${
                          isSelected ? 'text-[#FFFFFF] italic' : 'text-[#FFFFFF]/85'
                        }`}
                      >
                        {chapter.title}
                      </div>
                    </div>
                    <span className="font-sans text-[11px] tracking-[0.18em] text-[#E5E5E5] pt-1 shrink-0 inline-flex items-center gap-1">
                      {chapter.videoUrl && <ExternalLink className="w-3 h-3" />}
                      <span>{chapter.duration}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
