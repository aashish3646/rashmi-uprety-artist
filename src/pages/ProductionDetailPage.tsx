import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Play, Image as ImageIcon } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ImageReveal } from '../components/ui/ImageReveal';
import { VideoEmbedPlayer } from '../components/ui/VideoEmbedPlayer';
import { Button } from '../components/ui/Button';
import { useAdminData } from '../context/AdminDataContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProductionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { productions, videos } = useAdminData();

  const production = productions.find(
    (p) => p.slug === slug || p.id === slug
  );

  usePageMeta({
    title: production
      ? `${production.production} — Rashmi Uprety`
      : 'Production Not Found — Rashmi Uprety',
    description: production?.description.slice(0, 155),
  });

  if (!production) {
    return (
      <div className="min-h-screen bg-monograph-paper text-[#1C1917] flex flex-col">
        <Navbar />
        <main className="flex-1 pt-32 pb-24 flex items-center justify-center">
          <div className="container-custom max-w-xl text-center space-y-6">
            <SectionLabel>ARCHIVE</SectionLabel>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
              Production Not Found
            </h1>
            <p className="font-sans text-sm text-[#665E54]">
              The requested production could not be located in the portfolio archive.
            </p>
            <Button to="/work" variant="primary">
              ← BACK TO ALL WORK
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedVideos = videos.filter(
    (v) => v.status === 'Published' && v.relatedProductionId === production.id
  );

  const relatedProductions = productions
    .filter((p) => p.status === 'Published' && p.id !== production.id)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 3);

  const credits = [
    { label: 'ROLE', value: production.character },
    { label: 'DIRECTOR', value: production.director },
    { label: 'WRITER', value: production.writer },
    { label: 'ADAPTATION', value: production.adaptation },
    { label: 'COMPANY', value: production.company },
    { label: 'VENUE', value: production.venue },
    { label: 'YEAR / PERIOD', value: production.year },
  ].filter((c) => Boolean(c.value && c.value.trim()));

  return (
    <div className="min-h-screen bg-monograph-paper text-[#1C1917]">
      <Navbar />
      <main className="pt-24 sm:pt-32 md:pt-36 pb-16 sm:pb-24">
        <div className="container-custom">
          {/* Back Breadcrumb */}
          <div className="mb-6 sm:mb-8">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] uppercase text-[#665E54] hover:text-[#9E472A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Work Archive</span>
            </Link>
          </div>

          {/* Header */}
          <div className="pb-8 sm:pb-12 border-b border-[#1C1917]/12 space-y-4">
            <SectionLabel>{production.category}</SectionLabel>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#1C1917] font-light tracking-tight leading-[1.02]">
              {production.production}
            </h1>
            {production.subtitle && (
              <p className="font-sans text-xs sm:text-sm tracking-[0.18em] uppercase text-[#9E472A]">
                {production.subtitle}
              </p>
            )}
          </div>

          {/* Cover Image or Editorial Typographic Frame */}
          <div className="py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              {production.featuredImage ? (
                <ImageReveal
                  src={production.featuredImage}
                  alt={production.production}
                  aspectRatio="16/10"
                  framed
                  priority
                  caption={production.company || production.production}
                  className="shadow-[0_20px_50px_rgba(28,25,23,0.08)]"
                />
              ) : (
                <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-8 sm:p-12 aspect-[16/10] flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#665E54]">
                    <span>PRODUCTION ARCHIVE</span>
                    <ImageIcon className="w-4 h-4 text-[#9E472A]" />
                  </div>
                  <div className="space-y-2">
                    <span className="font-serif text-3xl sm:text-4xl text-[#1C1917] block">
                      {production.production}
                    </span>
                    <span className="font-sans text-xs text-[#665E54] block">
                      Production photography can be uploaded and assigned anytime via the Studio CMS.
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Description & Verified Credits */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4 font-sans text-sm sm:text-base text-[#1C1917]/85 leading-relaxed whitespace-pre-line">
                {production.description}
              </div>

              {credits.length > 0 && (
                <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-6 space-y-4">
                  <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#9E472A] font-medium">
                    PRODUCTION CREDITS
                  </span>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                    {credits.map((credit) => (
                      <div key={credit.label}>
                        <dt className="text-[10px] tracking-[0.2em] uppercase text-[#665E54]">
                          {credit.label}
                        </dt>
                        <dd className="text-xs sm:text-sm font-medium text-[#1C1917] mt-1">
                          {credit.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {production.pressLinks && production.pressLinks.length > 0 && (
                <div className="space-y-3">
                  <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#665E54]">
                    PRESS &amp; EXTERNAL COVERAGE
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {production.pressLinks.map((link) => (
                      <a
                        key={link.id || link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#ECE6DA] border border-[#1C1917]/15 text-[11px] tracking-[0.16em] uppercase text-[#1C1917] hover:border-[#9E472A] hover:text-[#9E472A] transition-colors"
                      >
                        {link.type === 'video' ? (
                          <Play className="w-3 h-3 text-[#9E472A]" />
                        ) : (
                          <ExternalLink className="w-3 h-3 text-[#9E472A]" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Production Gallery */}
          {production.galleryImages && production.galleryImages.length > 0 && (
            <section className="pt-10 sm:pt-14 border-t border-[#1C1917]/10 space-y-6">
              <SectionLabel>PRODUCTION PHOTOGRAPHS</SectionLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {production.galleryImages.map((imgSrc, idx) => (
                  <ImageReveal
                    key={`${production.id}-gal-${idx}`}
                    src={imgSrc}
                    alt={`${production.production} photograph ${idx + 1}`}
                    aspectRatio="4/3"
                    framed
                  />
                ))}
              </div>
            </section>
          )}

          {/* Embedded Related Videos */}
          {relatedVideos.length > 0 && (
            <section className="pt-12 sm:pt-16 mt-12 border-t border-[#1C1917]/10 space-y-6">
              <SectionLabel>RELATED VIDEO</SectionLabel>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {relatedVideos.map((vid) => (
                  <VideoEmbedPlayer key={vid.id} video={vid} />
                ))}
              </div>
            </section>
          )}

          {/* Related Productions */}
          {relatedProductions.length > 0 && (
            <section className="pt-12 sm:pt-16 mt-12 border-t border-[#1C1917]/10 space-y-6">
              <div className="flex items-center justify-between">
                <SectionLabel>MORE FROM THE ARCHIVE</SectionLabel>
                <Link
                  to="/work"
                  className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#9E472A] hover:underline"
                >
                  All Productions →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedProductions.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/work/${rel.slug}`}
                    className="group bg-[#ECE6DA] border border-[#1C1917]/12 p-5 hover:border-[#9E472A] transition-colors space-y-2"
                  >
                    <span className="block font-sans text-[10px] tracking-[0.2em] uppercase text-[#9E472A]">
                      {rel.category}
                    </span>
                    <h3 className="font-serif text-2xl text-[#1C1917] group-hover:text-[#9E472A] transition-colors">
                      {rel.production}
                    </h3>
                    <span className="block font-sans text-xs text-[#665E54]">
                      {rel.character}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
