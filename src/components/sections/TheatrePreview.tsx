import { Link } from 'react-router-dom';
import { ExternalLink, Play, ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { useAdminData } from '../../context/AdminDataContext';

export function TheatrePreview() {
  const { productions } = useAdminData();

  const publishedProductions = productions
    .filter((p) => p.status === 'Published')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section className="relative py-14 sm:py-20 md:py-28 bg-[#F4F4F5] border-t border-[#0A0A0A]/10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-8 sm:pb-10 border-b border-[#0A0A0A]/12">
          <div>
            <SectionLabel index="01">SELECTED WORKS</SectionLabel>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0A0A0A] mt-2 sm:mt-3 uppercase font-light tracking-tight">
              THEATRE <span className="italic text-[#0A0A0A]">ARCHIVE</span>
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#525252] max-w-sm leading-relaxed">
            Stage productions, solo storytelling, folk satire, and festival performances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-8 sm:pt-10">
          {publishedProductions.map((prod, idx) => (
            <article
              key={prod.id}
              className="bg-[#FFFFFF] border border-[#0A0A0A]/12 p-5 sm:p-7 flex flex-col justify-between gap-5 hover:border-[#0A0A0A]/60 transition-colors"
            >
              <div className="space-y-3.5">
                {prod.featuredImage && (
                  <Link to={`/work/${prod.slug}`} className="block overflow-hidden aspect-[16/9] bg-[#E5E5E5] mb-2">
                    <img
                      src={prod.featuredImage}
                      alt={prod.production}
                      loading="lazy"
                      className="w-full h-full object-cover object-[center_20%] hover:scale-[1.03] transition-transform duration-700"
                    />
                  </Link>
                )}

                <div className="flex items-center justify-between gap-3 font-sans text-[10px] tracking-[0.22em] uppercase">
                  <span className="text-[#0A0A0A] font-medium">
                    {String(idx + 1).padStart(2, '0')} · {prod.category}
                  </span>
                  {prod.year && <span className="text-[#525252]">{prod.year}</span>}
                </div>

                <div>
                  <Link to={`/work/${prod.slug}`} className="group inline-flex items-start gap-2">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#0A0A0A] group-hover:text-[#0A0A0A] transition-colors font-light leading-snug">
                      {prod.production}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#0A0A0A] mt-2 shrink-0 opacity-60 group-hover:opacity-100" />
                  </Link>
                  {prod.subtitle && (
                    <p className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#525252] mt-1">
                      {prod.subtitle}
                    </p>
                  )}
                </div>

                <p className="font-sans text-xs sm:text-sm text-[#525252] leading-relaxed line-clamp-3">
                  {prod.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#0A0A0A]/10">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs">
                  {prod.character && (
                    <div>
                      <dt className="text-[9px] tracking-[0.2em] uppercase text-[#525252]">ROLE</dt>
                      <dd className="font-medium text-[#0A0A0A] mt-0.5">{prod.character}</dd>
                    </div>
                  )}
                  {prod.director && (
                    <div>
                      <dt className="text-[9px] tracking-[0.2em] uppercase text-[#525252]">DIRECTOR</dt>
                      <dd className="font-medium text-[#0A0A0A] mt-0.5">{prod.director}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Link
                    to={`/work/${prod.slug}`}
                    className="font-sans text-[11px] tracking-[0.18em] uppercase text-[#0A0A0A] font-medium hover:underline"
                  >
                    FULL DETAILS →
                  </Link>

                  {prod.pressLinks && prod.pressLinks.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {prod.pressLinks.slice(0, 2).map((link) => (
                        <a
                          key={link.id || link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#F4F4F5] border border-[#0A0A0A]/12 text-[10px] tracking-[0.14em] uppercase text-[#0A0A0A] hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
                        >
                          {link.type === 'video' ? (
                            <Play className="w-2.5 h-2.5 text-[#0A0A0A]" />
                          ) : (
                            <ExternalLink className="w-2.5 h-2.5 text-[#0A0A0A]" />
                          )}
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="pt-8 sm:pt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <Button
            to="/work"
            variant="primary"
            className="w-full sm:w-auto"
            ariaLabel="Explore complete work archive"
          >
            EXPLORE ALL WORK →
          </Button>
          <Button
            to="/showreel"
            variant="outline"
            className="w-full sm:w-auto"
            ariaLabel="Watch performance videos"
          >
            WATCH VIDEOS &amp; SHOWREEL
          </Button>
        </div>
      </div>
    </section>
  );
}
