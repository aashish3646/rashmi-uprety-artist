import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Pause, Play, Phone, Mail, MapPin } from 'lucide-react';
import { HERO_SOLO_SLIDES } from '../../data/contentData';
import { useAdminData } from '../../context/AdminDataContext';
import { Button } from '../ui/Button';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { artistProfile, homeConfig } = useAdminData();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Smooth auto-play across Rashmi's solo portraits on mobile and desktop
  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SOLO_SLIDES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  // Preload next slide image for stutter-free transitions on mobile & laptop
  useEffect(() => {
    const nextIdx = (currentSlide + 1) % HERO_SOLO_SLIDES.length;
    const img = new Image();
    img.src = HERO_SOLO_SLIDES[nextIdx].src;
  }, [currentSlide]);

  const activeSlide = HERO_SOLO_SLIDES[currentSlide];
  const telHref = `tel:${artistProfile.contact.replace(/[^+\d]/g, '')}`;
  const mailHref = `mailto:${artistProfile.email}`;

  return (
    <section className="relative lg:min-h-screen pt-20 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 flex items-center overflow-hidden bg-monograph-paper">
      <div className="container-custom relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: Namaste Greeting + Exact Intro + Casting Specs */}
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center space-y-4 sm:space-y-6">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="w-7 h-[1px] bg-[#9E472A]" aria-hidden="true" />
              <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#9E472A] font-medium">
                {homeConfig.heroSubtitle}
              </span>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <h1 className="font-serif text-[2.4rem] sm:text-6xl xl:text-[5rem] tracking-[-0.02em] leading-[0.94] text-[#1C1917] uppercase font-light">
                RASHMI <span className="italic text-[#9E472A]">UPRETY</span>
              </h1>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2.5 sm:space-y-3 max-w-xl font-sans text-[13px] sm:text-sm text-[#1C1917]/85 leading-relaxed"
            >
              {artistProfile.introParagraphs.map((para, idx) => (
                <p key={idx} className={idx === 0 ? 'text-sm sm:text-base text-[#1C1917] font-normal' : 'text-[#665E54]'}>
                  {para}
                </p>
              ))}
            </motion.div>

            {/* Compact Modern Casting Profile Strip */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#ECE6DA]/85 border border-[#1C1917]/12 p-4 sm:p-5 space-y-3.5 max-w-xl"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pb-3 border-b border-[#1C1917]/10 font-sans">
                <div>
                  <span className="block text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#665E54]">
                    HEIGHT
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#1C1917]">
                    {artistProfile.height}
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#665E54]">
                    WEIGHT
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#1C1917]">
                    {artistProfile.weight}
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#665E54]">
                    COMPLEXION
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#1C1917]">
                    {artistProfile.complexion}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-2 gap-x-5 text-xs font-sans text-[#1C1917]">
                <span className="inline-flex items-center gap-1.5 text-[#665E54]">
                  <MapPin className="w-3.5 h-3.5 text-[#9E472A] shrink-0" />
                  <span>{artistProfile.location}</span>
                </span>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#9E472A] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#9E472A] shrink-0" />
                  <span>{artistProfile.contact}</span>
                </a>
                <a
                  href={mailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#9E472A] transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#9E472A] shrink-0" />
                  <span>{artistProfile.email}</span>
                </a>
              </div>
            </motion.div>

            {/* Primary Actions */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <Button
                to="/work"
                variant="primary"
                className="w-full sm:w-auto"
                ariaLabel="Explore Rashmi Uprety work"
              >
                {homeConfig.ctaLabel || 'EXPLORE MY WORK →'}
              </Button>
              <Button
                to="/contact"
                variant="outline"
                className="w-full sm:w-auto"
                ariaLabel="Contact or collaborate with Rashmi Uprety"
              >
                CONTACT / COLLABORATE
              </Button>
            </motion.div>
          </div>

          {/* Right Column: Auto-Playing Solo Portrait Showcase */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div
              className="bg-[#ECE6DA] p-2.5 sm:p-4 border border-[#1C1917]/12 shadow-[0_24px_60px_rgba(28,25,23,0.1)] max-w-lg mx-auto lg:ml-auto"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="relative aspect-[4/4.3] sm:aspect-[3/4] max-h-[46vh] sm:max-h-[60vh] lg:max-h-[70vh] w-full overflow-hidden bg-[#E2DACB]">
                <AnimatePresence mode="sync">
                  <motion.img
                    key={activeSlide.id}
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.04 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-cover will-change-transform"
                    style={{ objectPosition: activeSlide.objectPosition }}
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className="absolute top-3 right-3 z-10 w-9 h-9 bg-[#1C1917]/65 backdrop-blur-sm text-[#F5F1E8] hover:bg-[#9E472A] transition-colors flex items-center justify-center cursor-pointer"
                  aria-label={isPaused ? 'Resume portrait slideshow' : 'Pause portrait slideshow'}
                >
                  {isPaused ? <Play className="w-3.5 h-3.5 ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="pt-3 px-1 flex items-center justify-between gap-3 font-sans">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#9E472A] font-medium shrink-0">
                    {String(currentSlide + 1).padStart(2, '0')} /{' '}
                    {String(HERO_SOLO_SLIDES.length).padStart(2, '0')}
                  </span>
                  <span className="text-[#1C1917]/25">·</span>
                  <span className="text-[10px] tracking-[0.18em] uppercase text-[#665E54] truncate">
                    {activeSlide.caption}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Portrait slides">
                  {HERO_SOLO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`View portrait ${idx + 1}`}
                      className={`h-1.5 transition-all duration-300 cursor-pointer ${
                        idx === currentSlide
                          ? 'w-5 bg-[#9E472A]'
                          : 'w-1.5 bg-[#1C1917]/25 hover:bg-[#1C1917]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
