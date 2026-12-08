import { Link } from 'react-router-dom';
import { ExternalLink, Play, Image as ImageIcon, ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ImageReveal } from '../components/ui/ImageReveal';
import { Button } from '../components/ui/Button';
import { useAdminData } from '../context/AdminDataContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function TheatrePage() {
  const { productions } = useAdminData();

  usePageMeta({
    title: 'Theatre Productions — Rashmi Uprety',
    description:
      'Live stage productions, solo workshops, and theatre festival performances by Rashmi Uprety.',
  });

  const published = productions
    .filter((p) => p.status === 'Published')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="min-h-screen bg-monograph-paper text-[#0A0A0A]">
      <Navbar />
      <main className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-8 sm:pb-12 border-b border-[#0A0A0A]/12">
            <div>
              <SectionLabel index="04">STAGE REPERTORY &amp; WORKSHOP</SectionLabel>
              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#0A0A0A] uppercase font-light mt-2 sm:mt-3 tracking-tight">
                LIVE <span className="italic text-[#0A0A0A]">THEATRE</span>
              </h1>
            </div>
            <p className="font-sans text-[11px] sm:text-xs text-[#525252] tracking-[0.18em] sm:tracking-[0.2em] uppercase max-w-xs md:text-right">
              {published.length} Stage Productions &amp; Festival Performances
            </p>
          </div>

          <div className="divide-y divide-[#0A0A0A]/10">
            {published.map((prod, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <article
                  key={prod.id}
                  className="py-10 sm:py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center"
                >
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <Link to={`/work/${prod.slug}`} className="block group">
                      {prod.featuredImage ? (
                        <ImageReveal
                          src={prod.featuredImage}
                          alt={prod.production}
                          aspectRatio="16/10"
                          framed
                          caption={`${prod.company || prod.category}${prod.year ? ` · ${prod.year}` : ''}`}
                          className="shadow-[0_20px_50px_rgba(10,10,10,0.08)]"
                        />
                      ) : (
                        <div className="bg-[#F4F4F5] border border-[#0A0A0A]/12 p-6 sm:p-10 aspect-[16/10] flex flex-col justify-between group-hover:border-[#0A0A0A]/60 transition-colors">
                          <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#525252]">
                            <span>{prod.category}</span>
                            <ImageIcon className="w-4 h-4 text-[#0A0A0A]" />
                          </div>
                          <span className="font-serif text-2xl sm:text-3xl text-[#0A0A0A]">
                            {prod.production}
                          </span>
                        </div>
                      )}
                    </Link>
                  </div>

                  <div className={`lg:col-span-7 space-y-4 sm:space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                      <span className="font-sans text-xs text-[#0A0A0A] tracking-[0.28em] font-semibold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="h-[1px] w-7 sm:w-8 bg-[#0A0A0A]/20" aria-hidden="true" />
                      <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#525252]">
                        {prod.category}
                      </span>
                    </div>

                    <div>
                      <Link to={`/work/${prod.slug}`} className="group inline-block">
                        <h2 className="font-serif text-3xl sm:text-5xl text-[#0A0A0A] group-hover:text-[#0A0A0A] transition-colors font-light leading-tight">
                          {prod.production}
                        </h2>
                      </Link>
                      {prod.subtitle && (
                        <p className="font-sans text-xs tracking-[0.14em] uppercase text-[#0A0A0A] mt-2">
                          {prod.subtitle}
                        </p>
                      )}
                    </div>

                    <p className="font-sans text-sm sm:text-base text-[#525252] leading-relaxed max-w-2xl whitespace-pre-line">
                      {prod.description}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/work/${prod.slug}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#0A0A0A] transition-colors font-sans text-[11px] tracking-[0.18em] uppercase font-medium"
                      >
                        <span>DETAILS &amp; CREDITS</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>

                      {prod.pressLinks?.map((link) => (
                        <a
                          key={link.id || link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#F4F4F5] border border-[#0A0A0A]/12 text-[11px] tracking-[0.14em] uppercase text-[#0A0A0A] hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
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

          <div className="mt-6 sm:mt-8 bg-[#F4F4F5] p-6 sm:p-12 border border-[#0A0A0A]/12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 sm:gap-6">
            <div className="space-y-2">
              <span className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#0A0A0A]">
                STAGE &amp; FILM COLLABORATIONS
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0A0A0A]">
                Looking to cast or collaborate on an upcoming production?
              </h3>
            </div>
            <Button
              to="/contact"
              variant="primary"
              className="w-full sm:w-auto shrink-0"
              ariaLabel="Inquire for theatre or film productions"
            >
              INQUIRE NOW →
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
