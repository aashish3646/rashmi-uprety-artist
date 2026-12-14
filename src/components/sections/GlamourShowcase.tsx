import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { ALL_GLAMOUR_PHOTOS } from '../../data/folderPhotos';

export function GlamourShowcase() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const featuredPhotos = ALL_GLAMOUR_PHOTOS.slice(0, 7);
  if (featuredPhotos.length === 0) return null;

  const leadPhoto = featuredPhotos[0];
  const secondaryPhotos = featuredPhotos.slice(1, 7);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % featuredPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + featuredPhotos.length) % featuredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, featuredPhotos.length]);

  return (
    <section className="py-14 sm:py-22 md:py-28 bg-[#F4F4F5] text-[#0A0A0A] border-t border-[#0A0A0A]/12">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-8 sm:pb-12 border-b border-[#0A0A0A]/12">
          <div>
            <SectionLabel index="02">PORTRAITS &amp; GLAMOUR</SectionLabel>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0A0A0A] mt-2 sm:mt-3 uppercase font-light tracking-tight">
              GLAMOUR <span className="italic">FRAMES</span>
            </h2>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2.5 font-sans text-[11px] tracking-[0.22em] uppercase text-[#0A0A0A] hover:opacity-70 transition-opacity self-start md:self-auto"
          >
            <span>VIEW FULL GALLERY ({ALL_GLAMOUR_PHOTOS.length}+)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Editorial Asymmetric Grid: Large Lead Portrait + 6-Frame Curated Mosaic */}
        <div className="pt-8 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          {/* Lead Glamour Frame */}
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="lg:col-span-5 group relative overflow-hidden bg-[#0A0A0A] border border-[#0A0A0A]/15 aspect-[3/4] lg:aspect-auto lg:min-h-[540px] cursor-pointer text-left"
            aria-label="Open featured glamour portrait"
          >
            <img
              src={leadPhoto}
              alt="Rashmi Uprety featured glamour portrait"
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/65 via-transparent to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#FFFFFF] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
              <span className="font-sans text-[10px] tracking-[0.22em] uppercase">
                01 / FEATURED PORTRAIT
              </span>
              <span className="w-8 h-8 bg-[#FFFFFF]/15 backdrop-blur-sm flex items-center justify-center">
                <Expand className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>

          {/* Secondary 6-Frame Editorial Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {secondaryPhotos.map((src, index) => {
              const slideIdx = index + 1;
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxIdx(slideIdx)}
                  className="group relative overflow-hidden bg-[#0A0A0A] border border-[#0A0A0A]/12 aspect-[3/4] cursor-pointer text-left"
                  aria-label={`Open glamour portrait ${slideIdx + 1}`}
                >
                  <img
                    src={src}
                    alt={`Rashmi Uprety glamour portrait ${slideIdx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-[#0A0A0A]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 text-[#FFFFFF]">
                    <span className="font-sans text-[9px] tracking-[0.2em] uppercase">
                      {String(slideIdx + 1).padStart(2, '0')}
                    </span>
                    <Expand className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIdx(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/20 text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + featuredPhotos.length) % featuredPhotos.length);
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/20 text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous portrait"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={featuredPhotos[lightboxIdx]}
              alt={`Rashmi Uprety glamour portrait ${lightboxIdx + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % featuredPhotos.length);
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/20 text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next portrait"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-sans text-[11px] tracking-[0.22em] uppercase text-[#FFFFFF]/80">
              {String(lightboxIdx + 1).padStart(2, '0')} / {String(featuredPhotos.length).padStart(2, '0')}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
