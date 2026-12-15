import { useState, useEffect, useMemo, useCallback, useRef, TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand, Layers, Grid, Plus, Pause, Play } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SectionLabel } from '../components/ui/SectionLabel';
import { VideoEmbedPlayer } from '../components/ui/VideoEmbedPlayer';
import { GALLERY_FEATURED } from '../data/contentData';
import { getMixedGallerySlides } from '../data/folderPhotos';
import { useAdminData } from '../context/AdminDataContext';
import { useAuth } from '../context/AuthContext';

type FilterKey = 'all' | 'portrait' | 'editorial' | 'theatre' | 'work' | 'behind-the-scenes';

interface LightboxPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  meta: string;
}

const GALLERY_FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Plates' },
  { key: 'portrait', label: 'Portraits' },
  { key: 'editorial', label: 'Editorial' },
  { key: 'theatre', label: 'Theatre' },
  { key: 'work', label: 'Screen' },
  { key: 'behind-the-scenes', label: 'On Set' },
];

export function GalleryPage() {
  const { galleryCollections, videos } = useAdminData();
  const { isAuthenticated } = useAuth();

  const publishedVideos = useMemo(
    () =>
      videos
        .filter((v) => v.status === 'Published')
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [videos]
  );

  const [viewMode, setViewMode] = useState<'moments' | 'archive'>('moments');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const mixedSlides = useMemo(() => getMixedGallerySlides(), []);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const heroTouchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isHeroPaused || mixedSlides.length <= 1) return;
    const id = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % mixedSlides.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [isHeroPaused, mixedSlides.length]);

  const activeHeroSlide = mixedSlides[heroSlideIdx] ?? null;

  const [lightboxList, setLightboxList] = useState<LightboxPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const publishedCollections = useMemo(
    () =>
      galleryCollections.filter(
        (c) => c.status === 'Published' && c.photos.length > 0
      ),
    [galleryCollections]
  );

  const visibleCollections = useMemo(() => {
    if (selectedTopicId === 'all') return publishedCollections;
    return publishedCollections.filter((c) => c.id === selectedTopicId);
  }, [publishedCollections, selectedTopicId]);

  const filteredArchiveItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_FEATURED;
    return GALLERY_FEATURED.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeLightboxItem =
    lightboxIndex !== null ? lightboxList[lightboxIndex] ?? null : null;

  const openCollectionLightbox = (collectionId: string, photoIdx: number) => {
    const col = publishedCollections.find((c) => c.id === collectionId);
    if (!col) return;
    const list: LightboxPhoto[] = col.photos.map((p) => ({
      id: p.id,
      src: p.src,
      alt: p.caption || col.topic,
      label: col.topic,
      meta: `${col.tag} · ${col.year}`,
    }));
    setLightboxList(list);
    setLightboxIndex(photoIdx);
  };

  const openArchiveLightbox = (photoIdx: number) => {
    const list: LightboxPhoto[] = filteredArchiveItems.map((item) => ({
      id: item.id,
      src: item.src,
      alt: item.alt,
      label: item.project || 'Portfolio Study',
      meta: `${item.category} · ${item.year || '2025'}`,
    }));
    setLightboxList(list);
    setLightboxIndex(photoIdx);
  };

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || lightboxList.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % lightboxList.length);
  }, [lightboxIndex, lightboxList.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || lightboxList.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + lightboxList.length) % lightboxList.length);
  }, [lightboxIndex, lightboxList.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <div className="min-h-screen bg-monograph-paper text-[#0A0A0A]">
      <Navbar />
      <main className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24">
        <div className="container-custom">
          {/* Header & View Mode Switch */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-[#0A0A0A]/12 mb-8">
            <div>
              <SectionLabel index="05">CURATED MOMENTS &amp; STILLS</SectionLabel>
              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#0A0A0A] uppercase font-light mt-2 sm:mt-3 tracking-tight">
                PHOTO <span className="italic text-[#0A0A0A]">GALLERY</span>
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex border border-[#0A0A0A]/15 bg-[#F4F4F5] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('moments')}
                  className={`px-3.5 sm:px-4 min-h-[38px] inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                    viewMode === 'moments'
                      ? 'bg-[#0A0A0A] text-[#FFFFFF]'
                      : 'text-[#525252] hover:text-[#0A0A0A]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Acts &amp; Moments</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('archive')}
                  className={`px-3.5 sm:px-4 min-h-[38px] inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                    viewMode === 'archive'
                      ? 'bg-[#0A0A0A] text-[#FFFFFF]'
                      : 'text-[#525252] hover:text-[#0A0A0A]'
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>All Plates</span>
                </button>
              </div>

              {isAuthenticated && (
                <Link
                  to="/admin/gallery"
                  className="px-3.5 min-h-[46px] inline-flex items-center gap-1.5 border border-[#0A0A0A]/40 bg-[#0A0A0A]/10 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] transition-colors font-sans text-[11px] tracking-[0.18em] uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Curate Topics</span>
                </Link>
              )}
            </div>
          </div>

          {/* Top Auto-Playing Mixed Showcase (Characters · Plays · Glamour · Workshops) */}
          {activeHeroSlide && (
            <section
              aria-label="Featured mixed gallery autoplay"
              className="mb-10 sm:mb-14 bg-[#0A0A0A] text-[#FFFFFF] border border-[#0A0A0A] overflow-hidden shadow-[0_24px_60px_rgba(10,10,10,0.14)]"
              onMouseEnter={() => setIsHeroPaused(true)}
              onMouseLeave={() => setIsHeroPaused(false)}
            >
              <div
                className="relative h-[50vh] sm:h-[60vh] lg:h-[66vh] w-full bg-[#0A0A0A] overflow-hidden"
                onTouchStart={(e) => {
                  heroTouchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (heroTouchStartX.current === null) return;
                  const delta = (e.changedTouches[0]?.clientX ?? 0) - heroTouchStartX.current;
                  heroTouchStartX.current = null;
                  if (Math.abs(delta) > 40) {
                    setHeroSlideIdx((prev) =>
                      delta < 0
                        ? (prev + 1) % mixedSlides.length
                        : (prev - 1 + mixedSlides.length) % mixedSlides.length
                    );
                  }
                }}
              >
                <AnimatePresence mode="sync">
                  <motion.img
                    key={activeHeroSlide.id}
                    src={activeHeroSlide.src}
                    alt={`${activeHeroSlide.title} — ${activeHeroSlide.category}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => {
                      setLightboxList(
                        mixedSlides.map((s) => ({
                          id: s.id,
                          src: s.src,
                          alt: s.title,
                          label: s.title,
                          meta: s.category,
                        }))
                      );
                      setLightboxIndex(heroSlideIdx);
                    }}
                    className="absolute inset-0 w-full h-full object-contain cursor-pointer"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/40 to-transparent" />

                {/* Top Controls */}
                <div className="absolute top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 flex items-center justify-between gap-2 z-10">
                  <span className="px-2.5 py-1 bg-[#0A0A0A]/75 backdrop-blur-sm border border-[#FFFFFF]/20 font-sans text-[10px] tracking-[0.2em] uppercase text-[#FFFFFF]">
                    {activeHeroSlide.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsHeroPaused((p) => !p)}
                      className="w-9 h-9 bg-[#0A0A0A]/75 backdrop-blur-sm border border-[#FFFFFF]/20 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A] transition-colors flex items-center justify-center cursor-pointer"
                      aria-label={isHeroPaused ? 'Play slideshow' : 'Pause slideshow'}
                    >
                      {isHeroPaused ? <Play className="w-3.5 h-3.5 ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLightboxList(
                          mixedSlides.map((s) => ({
                            id: s.id,
                            src: s.src,
                            alt: s.title,
                            label: s.title,
                            meta: s.category,
                          }))
                        );
                        setLightboxIndex(heroSlideIdx);
                      }}
                      className="w-9 h-9 bg-[#0A0A0A]/75 backdrop-blur-sm border border-[#FFFFFF]/20 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A] transition-colors flex items-center justify-center cursor-pointer"
                      aria-label="Inspect photo fullscreen"
                    >
                      <Expand className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Prev/Next Arrows */}
                <button
                  type="button"
                  onClick={() =>
                    setHeroSlideIdx((prev) => (prev - 1 + mixedSlides.length) % mixedSlides.length)
                  }
                  className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#0A0A0A]/65 hover:bg-[#FFFFFF] hover:text-[#0A0A0A] text-[#FFFFFF] border border-[#FFFFFF]/20 items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous highlight"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroSlideIdx((prev) => (prev + 1) % mixedSlides.length)}
                  className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#0A0A0A]/65 hover:bg-[#FFFFFF] hover:text-[#0A0A0A] text-[#FFFFFF] border border-[#FFFFFF]/20 items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next highlight"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Caption & Progress Strip */}
              <div className="px-4 sm:px-6 py-3.5 border-t border-[#FFFFFF]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <span className="block font-serif text-lg sm:text-xl text-[#FFFFFF] truncate">
                    {activeHeroSlide.title}
                  </span>
                  <span className="block font-sans text-[10px] tracking-[0.2em] uppercase text-[#FFFFFF]/65">
                    CHARACTERS · PLAYS · GLAMOUR · WORKSHOPS
                  </span>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#FFFFFF]/80 shrink-0">
                    {String(heroSlideIdx + 1).padStart(2, '0')} / {String(mixedSlides.length).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[200px] sm:max-w-none">
                    {mixedSlides.slice(0, 12).map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setHeroSlideIdx(idx)}
                        aria-label={`Jump to slide ${idx + 1}`}
                        className={`h-1.5 transition-all cursor-pointer shrink-0 ${
                          idx === heroSlideIdx ? 'w-5 bg-[#FFFFFF]' : 'w-1.5 bg-[#FFFFFF]/30'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Music Videos, Short Films & Stage Songs (Inline Play + Open in YouTube) */}
          {publishedVideos.length > 0 && (
            <section
              aria-label="Music videos and screen works"
              className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#0A0A0A]/12"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
                <div>
                  <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#525252]">
                    MUSIC VIDEOS · SHORT FILMS · STAGE SONGS
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl text-[#0A0A0A] font-light tracking-tight mt-1">
                    WATCH <span className="italic">VIDEOS</span>
                  </h2>
                </div>
                <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#525252]">
                  PLAY INLINE OR OPEN IN YOUTUBE
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {publishedVideos.map((video) => (
                  <VideoEmbedPlayer key={video.id} video={video} />
                ))}
              </div>
            </section>
          )}

          {viewMode === 'moments' ? (
            /* Curated Topic Sections ("Photos from This Act / Moment") */
            <div className="space-y-12 sm:space-y-16">
              {/* Topic Filter Strip */}
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap"
                role="tablist"
                aria-label="Filter curated moments by topic"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedTopicId === 'all'}
                  onClick={() => setSelectedTopicId('all')}
                  className={`relative shrink-0 px-4 min-h-[40px] py-2 font-sans text-[11px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                    selectedTopicId === 'all'
                      ? 'bg-[#0A0A0A] text-[#FFFFFF]'
                      : 'text-[#525252] hover:text-[#0A0A0A] border border-[#0A0A0A]/12 bg-[#F4F4F5]/40'
                  }`}
                >
                  All Topics ({publishedCollections.length})
                </button>
                {publishedCollections.map((col) => {
                  const isActive = selectedTopicId === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedTopicId(col.id)}
                      className={`relative shrink-0 px-4 min-h-[40px] py-2 font-sans text-[11px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0A0A0A] text-[#FFFFFF]'
                          : 'text-[#525252] hover:text-[#0A0A0A] border border-[#0A0A0A]/12 bg-[#F4F4F5]/40'
                      }`}
                    >
                      {col.topic}
                    </button>
                  );
                })}
              </div>

              {/* Topic Chapters */}
              <div className="divide-y divide-[#0A0A0A]/12 space-y-12 sm:space-y-16">
                {visibleCollections.map((collection, colIdx) => (
                  <section
                    key={collection.id}
                    className={colIdx > 0 ? 'pt-12 sm:pt-16' : ''}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 mb-6 sm:mb-8 items-end">
                      <div className="lg:col-span-7 space-y-2">
                        <div className="flex items-center gap-3 font-sans text-[10px] tracking-[0.24em] uppercase">
                          <span className="text-[#0A0A0A] font-medium">
                            {String(colIdx + 1).padStart(2, '0')}
                          </span>
                          <span className="w-6 h-[1px] bg-[#0A0A0A]/40" />
                          <span className="text-[#525252]">
                            {collection.tag} · {collection.year}
                          </span>
                        </div>
                        <h2 className="font-serif text-3xl sm:text-5xl text-[#0A0A0A] font-light tracking-tight">
                          {collection.topic}
                        </h2>
                      </div>

                      <div className="lg:col-span-5 space-y-1.5 lg:text-right">
                        {collection.description && (
                          <p className="font-sans text-xs sm:text-sm text-[#525252] leading-relaxed">
                            {collection.description}
                          </p>
                        )}
                        <span className="inline-block font-sans text-[10px] tracking-[0.22em] uppercase text-[#0A0A0A]">
                          {collection.photos.length}{' '}
                          {collection.photos.length === 1 ? 'MOMENT' : 'MOMENTS'}
                        </span>
                      </div>
                    </div>

                    <div className="columns-2 lg:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
                      {collection.photos.map((photo, photoIdx) => {
                        const isFeaturedWide = photo.id === 'cp-aicho-7';
                        return (
                          <article
                            key={photo.id}
                            className={`break-inside-avoid ${isFeaturedWide ? '[column-span:all]' : ''}`}
                          >
                            <button
                              type="button"
                              onClick={() => openCollectionLightbox(collection.id, photoIdx)}
                              className="group w-full text-left bg-[#F4F4F5] p-2 sm:p-3 border border-[#0A0A0A]/12 hover:border-[#0A0A0A]/60 transition-all duration-300 shadow-[0_10px_28px_rgba(10,10,10,0.06)] hover:shadow-[0_18px_40px_rgba(10,10,10,0.12)] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]"
                              aria-label={`Inspect ${photo.caption || collection.topic}`}
                            >
                              <div className="relative overflow-hidden bg-[#141414]">
                                <img
                                  src={photo.src}
                                  alt={photo.caption || collection.topic}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                />
                                <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/20 transition-colors duration-300 flex items-center justify-center">
                                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-11 h-11 rounded-full bg-[#FFFFFF]/95 text-[#0A0A0A] flex items-center justify-center shadow-md">
                                    <Expand className="w-4 h-4" />
                                  </span>
                                </div>
                              </div>

                              <div className="pt-2.5 sm:pt-3 px-0.5 flex items-center justify-between gap-2 font-sans text-[10px] tracking-[0.14em] uppercase">
                                <span className="text-[#0A0A0A] truncate">
                                  {photo.caption || collection.topic}
                                </span>
                                <span className="text-[#0A0A0A] shrink-0">
                                  {String(photoIdx + 1).padStart(2, '0')}
                                </span>
                              </div>
                            </button>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          ) : (
            /* Full Filterable Archive Grid */
            <div>
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap mb-6"
                role="tablist"
                aria-label="Filter archive images"
              >
                {GALLERY_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveFilter(filter.key);
                        setLightboxIndex(null);
                      }}
                      className={`relative shrink-0 px-4 min-h-[40px] py-2 font-sans text-[11px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#FFFFFF]'
                          : 'text-[#525252] hover:text-[#0A0A0A] border border-[#0A0A0A]/12 bg-[#F4F4F5]/40'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="gallery-filter-pill"
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                          className="absolute inset-0 bg-[#0A0A0A]"
                        />
                      )}
                      <span className="relative z-10">{filter.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between font-sans text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#525252] mb-6">
                <span>{filteredArchiveItems.length} ARCHIVAL PLATES</span>
                <span>TAP PLATE TO INSPECT</span>
              </div>

              <div className="columns-2 lg:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
                {filteredArchiveItems.map((item, idx) => {
                  return (
                    <article
                      key={item.id}
                      className="break-inside-avoid"
                    >
                      <button
                        type="button"
                        onClick={() => openArchiveLightbox(idx)}
                        className="group w-full text-left bg-[#F4F4F5] p-2 sm:p-3 border border-[#0A0A0A]/12 hover:border-[#0A0A0A]/60 transition-all duration-300 shadow-[0_10px_28px_rgba(10,10,10,0.06)] hover:shadow-[0_20px_45px_rgba(10,10,10,0.12)] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]"
                        aria-label={`Open ${item.project || item.alt} in lightbox`}
                      >
                        <div className="relative overflow-hidden bg-[#141414]">
                          <img
                            src={item.src}
                            alt={item.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/20 transition-colors duration-300 flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-11 h-11 rounded-full bg-[#FFFFFF]/95 text-[#0A0A0A] flex items-center justify-center shadow-md">
                              <Expand className="w-4 h-4" />
                            </span>
                          </div>
                        </div>

                        <div className="pt-2.5 sm:pt-3 px-0.5 flex items-center justify-between gap-2 font-sans text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase">
                          <span className="text-[#0A0A0A] font-medium truncate">
                            {item.project || 'Portfolio Study'}
                          </span>
                          <span className="text-[#0A0A0A] shrink-0">
                            {item.year || '2025'}
                          </span>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Touch-Swipe Archival Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/96 backdrop-blur-md text-[#FFFFFF] flex flex-col justify-between p-4 sm:p-8 pb-safe"
            role="dialog"
            aria-modal="true"
            aria-label="Photo Lightbox"
            onClick={() => setLightboxIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-3.5 sm:pb-4 gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="font-sans text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#FFFFFF]/80 truncate">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(lightboxList.length).padStart(2, '0')} · {activeLightboxItem.label}
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex items-center gap-2 px-3.5 min-h-[40px] border border-[#FFFFFF]/20 text-[11px] font-sans tracking-[0.2em] uppercase hover:border-[#E5E5E5] hover:text-[#E5E5E5] transition-colors cursor-pointer shrink-0"
                aria-label="Close lightbox"
              >
                <span>CLOSE</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-3 sm:my-4 min-h-0 select-none"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handlePrev}
                className="hidden sm:flex absolute left-2 md:left-6 z-10 w-11 h-11 items-center justify-center border border-[#FFFFFF]/20 bg-[#0A0A0A]/70 hover:bg-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLightboxItem.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="max-h-full max-w-5xl flex flex-col items-center justify-center"
                >
                  <img
                    src={activeLightboxItem.src}
                    alt={activeLightboxItem.alt}
                    className="max-h-[64vh] sm:max-h-[72vh] w-auto object-contain border border-[#FFFFFF]/15 shadow-2xl"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={handleNext}
                className="hidden sm:flex absolute right-2 md:right-6 z-10 w-11 h-11 items-center justify-center border border-[#FFFFFF]/20 bg-[#0A0A0A]/70 hover:bg-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="border-t border-[#FFFFFF]/12 pt-3.5 sm:pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-serif text-base sm:text-xl text-[#FFFFFF] text-center sm:text-left line-clamp-2">
                {activeLightboxItem.alt}
              </p>

              <div className="flex items-center justify-between w-full sm:hidden gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex-1 min-h-[44px] flex items-center justify-center gap-2 border border-[#FFFFFF]/20 text-[11px] font-sans uppercase tracking-[0.2em]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <span className="font-sans text-[10px] tracking-[0.18em] uppercase text-[#FFFFFF]/50">
                  Swipe
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 min-h-[44px] flex items-center justify-center gap-2 border border-[#FFFFFF]/20 text-[11px] font-sans uppercase tracking-[0.2em]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <span className="hidden sm:inline-block font-sans text-[10px] tracking-[0.24em] uppercase text-[#E5E5E5] shrink-0">
                {activeLightboxItem.meta}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
