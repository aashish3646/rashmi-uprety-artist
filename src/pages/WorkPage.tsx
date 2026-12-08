import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Play, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ImageReveal } from '../components/ui/ImageReveal';
import { useAdminData } from '../context/AdminDataContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { ProductionCategory } from '../types/admin';

const WORK_FILTERS: ('All' | ProductionCategory)[] = [
  'All',
  'Theatre Productions',
  'Solo Performances',
  'Comedy / Satire',
  'Folk Theatre',
  'Other Performances',
];

export function WorkPage() {
  const { productions } = useAdminData();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductionCategory>('All');

  usePageMeta({
    title: 'Work & Theatre Productions — Rashmi Uprety',
    description:
      'Complete theatrical and performance archive of Rashmi Uprety including Jayamaya, Long Time No See, Yellow Comedy, Aayojana Number 160, Pratyancha, Ek Boli Ek Daam, and Malami.',
  });

  const publishedProductions = useMemo(
    () =>
      productions
        .filter((p) => p.status === 'Published')
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [productions]
  );

  const filteredProductions = useMemo(() => {
    if (selectedCategory === 'All') return publishedProductions;
    return publishedProductions.filter((p) => p.category === selectedCategory);
  }, [publishedProductions, selectedCategory]);

  return (
    <div className="min-h-screen bg-monograph-paper text-[#0A0A0A]">
      <Navbar />
      <main className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-[#0A0A0A]/12">
            <div>
              <SectionLabel index="03">THEATRICAL &amp; PERFORMANCE ARCHIVE</SectionLabel>
              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#0A0A0A] uppercase font-light mt-2 sm:mt-3 tracking-tight">
                SELECTED <span className="italic text-[#0A0A0A]">WORK</span>
              </h1>
            </div>

            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap"
              role="tablist"
              aria-label="Filter productions by category"
            >
              {WORK_FILTERS.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative shrink-0 px-4 min-h-[40px] py-2 font-sans text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#FFFFFF]'
                        : 'text-[#525252] hover:text-[#0A0A0A] border border-[#0A0A0A]/12 bg-[#F4F4F5]/40'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        className="absolute inset-0 bg-[#0A0A0A]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Production Rows */}
          <div className="divide-y divide-[#0A0A0A]/10">
            {filteredProductions.map((prod, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <article
                  key={prod.id}
                  className="py-10 sm:py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center"
                >
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <Link to={`/work/${prod.slug}`} className="block group">
                      {prod.featuredImage ? (
                        <ImageReveal
                          src={prod.featuredImage}
                          alt={prod.production}
                          aspectRatio="16/10"
                          framed
                          caption={prod.company || prod.category}
                          className="shadow-[0_18px_45px_rgba(10,10,10,0.08)]"
                        />
                      ) : (
                        <div className="bg-[#F4F4F5] border border-[#0A0A0A]/12 p-6 sm:p-10 aspect-[16/10] flex flex-col justify-between group-hover:border-[#0A0A0A]/60 transition-colors">
                          <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#525252]">
                            <span>{prod.category}</span>
                            <ImageIcon className="w-4 h-4 text-[#0A0A0A]" />
                          </div>
                          <div className="space-y-1.5">
                            <span className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] block group-hover:text-[#0A0A0A] transition-colors">
                              {prod.production}
                            </span>
                            {prod.venue && (
                              <span className="font-sans text-xs text-[#525252] block">
                                {prod.venue}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </Link>
                  </div>

                  <div className={`lg:col-span-6 space-y-4 sm:space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-sans text-xs text-[#0A0A0A] tracking-[0.26em] font-semibold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="h-[1px] w-7 bg-[#0A0A0A]/20" />
                      <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#525252]">
                        {prod.category}
                      </span>
                    </div>

                    <div>
                      <Link to={`/work/${prod.slug}`} className="group inline-block">
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] group-hover:text-[#0A0A0A] transition-colors font-light leading-tight">
                          {prod.production}
                        </h2>
                      </Link>
                      {prod.subtitle && (
                        <p className="font-sans text-xs tracking-[0.14em] uppercase text-[#0A0A0A] mt-1.5">
                          {prod.subtitle}
                        </p>
                      )}
                    </div>

                    <p className="font-sans text-sm sm:text-base text-[#525252] leading-relaxed line-clamp-4">
                      {prod.description}
                    </p>

                    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#0A0A0A]/10 font-sans">
                      {prod.character && (
                        <div>
                          <dt className="text-[10px] tracking-[0.2em] uppercase text-[#525252]">ROLE</dt>
                          <dd className="text-xs font-medium text-[#0A0A0A] mt-1">{prod.character}</dd>
                        </div>
                      )}
                      {prod.director && (
                        <div>
                          <dt className="text-[10px] tracking-[0.2em] uppercase text-[#525252]">DIRECTOR</dt>
                          <dd className="text-xs font-medium text-[#0A0A0A] mt-1">{prod.director}</dd>
                        </div>
                      )}
                      {prod.year && (
                        <div>
                          <dt className="text-[10px] tracking-[0.2em] uppercase text-[#525252]">YEAR</dt>
                          <dd className="text-xs font-medium text-[#0A0A0A] mt-1">{prod.year}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/work/${prod.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#0A0A0A] transition-colors font-sans text-[11px] tracking-[0.18em] uppercase font-medium"
                      >
                        <span>VIEW PRODUCTION</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>

                      {prod.pressLinks?.slice(0, 2).map((link) => (
                        <a
                          key={link.id || link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-[#F4F4F5] border border-[#0A0A0A]/12 text-[10px] tracking-[0.16em] uppercase text-[#0A0A0A] hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
                        >
                          {link.type === 'video' ? (
                            <Play className="w-3 h-3 text-[#0A0A0A]" />
                          ) : (
                            <ExternalLink className="w-3 h-3 text-[#0A0A0A]" />
                          )}
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
