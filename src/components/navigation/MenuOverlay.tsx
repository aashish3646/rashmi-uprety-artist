import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../../data/contentData';

export interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const activeIndex = Math.max(
    0,
    NAV_LINKS.findIndex((item) => item.path === location.pathname)
  );
  const [hoveredIdx, setHoveredIdx] = useState<number>(activeIndex);

  useEffect(() => {
    setHoveredIdx(activeIndex);
  }, [activeIndex, isOpen]);

  // Prevent background scrolling when overlay is open & handle ESC key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const currentPreview = NAV_LINKS[hoveredIdx] ?? NAV_LINKS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F5F1E8] text-[#1C1917] p-6 sm:p-10 lg:px-14 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Editorial Navigation Index"
        >
          {/* Header inside overlay */}
          <div className="flex items-center justify-between border-b border-[#1C1917]/12 pb-6">
            <Link to="/" onClick={onClose} className="group text-left">
              <span className="block font-serif text-xl sm:text-2xl tracking-[0.14em] text-[#1C1917] group-hover:text-[#9E472A] transition-colors">
                RASHMI UPRETY
              </span>
              <span className="block font-sans text-[10px] tracking-[0.28em] text-[#665E54] uppercase">
                PORTFOLIO MONOGRAPH · INDEX
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-2.5 font-sans text-[11px] tracking-[0.22em] text-[#1C1917] hover:text-[#9E472A] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E472A] px-4 py-2.5 border border-[#1C1917]/15 bg-[#ECE6DA]/60 cursor-pointer"
              aria-label="Close navigation menu"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Center Split Navigation + Live Editorial Preview */}
          <div className="my-auto py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center max-w-7xl mx-auto w-full">
            <nav className="lg:col-span-7 flex flex-col items-start divide-y divide-[#1C1917]/10 w-full">
              {NAV_LINKS.map((item, index) => {
                const isActive = location.pathname === item.path;
                const isHovered = hoveredIdx === index;

                return (
                  <motion.div
                    key={item.path}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="w-full"
                    onMouseEnter={() => setHoveredIdx(index)}
                  >
                    <Link
                      to={item.path}
                      onClick={onClose}
                      className={`group flex items-center justify-between gap-4 py-3.5 sm:py-4 w-full transition-colors ${
                        isActive ? 'text-[#9E472A]' : 'text-[#1C1917] hover:text-[#9E472A]'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-7">
                        <span className="font-sans text-[11px] tracking-[0.22em] text-[#665E54] group-hover:text-[#9E472A] transition-colors w-6">
                          {item.number}
                        </span>
                        <span
                          className={`font-serif text-3xl sm:text-5xl tracking-wide uppercase transition-transform duration-300 group-hover:translate-x-2.5 ${
                            isHovered ? 'italic' : ''
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden sm:inline-block font-sans text-[10px] tracking-[0.2em] uppercase text-[#665E54] group-hover:text-[#1C1917] transition-colors">
                          {item.tagline}
                        </span>
                        <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Right Column: Live Editorial Preview Frame */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="bg-[#ECE6DA] p-4 border border-[#1C1917]/12 shadow-lg">
                <div className="relative aspect-[3/4] max-h-[54vh] w-full overflow-hidden bg-[#E2DACB]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentPreview.path}
                      src={currentPreview.preview}
                      alt={currentPreview.label}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover object-[center_18%]"
                    />
                  </AnimatePresence>
                </div>
                <div className="pt-3.5 flex items-center justify-between font-sans text-[10px] tracking-[0.22em] uppercase text-[#665E54]">
                  <span>
                    {currentPreview.number} · {currentPreview.label}
                  </span>
                  <span className="text-[#9E472A]">{currentPreview.tagline}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer inside overlay */}
          <div className="border-t border-[#1C1917]/12 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.2em] text-[#665E54] font-sans uppercase">
            <div>© {new Date().getFullYear()} RASHMI UPRETY · ALL RIGHTS RESERVED</div>
            <div className="flex gap-5">
              <span>CINEMA</span>
              <span>·</span>
              <span>THEATRE</span>
              <span>·</span>
              <span>MONOLOGUE</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
