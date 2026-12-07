import { useMemo, useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SectionLabel } from '../components/ui/SectionLabel';
import { VideoEmbedPlayer } from '../components/ui/VideoEmbedPlayer';
import { Button } from '../components/ui/Button';
import { useAdminData } from '../context/AdminDataContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function ShowreelPage() {
  const { videos } = useAdminData();
  const [platformFilter, setPlatformFilter] = useState<'all' | 'youtube' | 'youtube-shorts' | 'tiktok'>('all');

  usePageMeta({
    title: 'Showreel & Videos — Rashmi Uprety',
    description:
      'Watch theatrical performances, stage reels, YouTube Shorts, and TikTok clips featuring Rashmi Uprety.',
  });

  const publishedVideos = useMemo(
    () =>
      videos
        .filter((v) => v.status === 'Published')
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [videos]
  );

  const filteredVideos = useMemo(() => {
    if (platformFilter === 'all') return publishedVideos;
    return publishedVideos.filter((v) => v.platform === platformFilter);
  }, [publishedVideos, platformFilter]);

  return (
    <div className="min-h-screen bg-monograph-paper text-[#1C1917]">
      <Navbar />
      <main className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-[#1C1917]/12 mb-10">
            <div>
              <SectionLabel index="05">SCREENING ROOM &amp; CLIPS</SectionLabel>
              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#1C1917] uppercase font-light mt-2 sm:mt-3 tracking-tight">
                VIDEO <span className="italic text-[#9E472A]">SHOWREEL</span>
              </h1>
              <p className="font-sans text-sm sm:text-base text-[#665E54] max-w-2xl mt-3 leading-relaxed">
                Watch stage excerpts, YouTube features, Shorts, and TikTok performance clips directly on the portfolio.
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {[
                { key: 'all' as const, label: 'All Videos' },
                { key: 'youtube' as const, label: 'YouTube' },
                { key: 'youtube-shorts' as const, label: 'Shorts' },
                { key: 'tiktok' as const, label: 'TikTok' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setPlatformFilter(item.key)}
                  className={`px-4 min-h-[40px] py-2 font-sans text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer shrink-0 ${
                    platformFilter === item.key
                      ? 'bg-[#1C1917] text-[#F5F1E8]'
                      : 'bg-[#ECE6DA]/60 text-[#665E54] border border-[#1C1917]/12 hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {filteredVideos.length === 0 ? (
            <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-12 text-center space-y-4">
              <p className="font-serif text-2xl text-[#1C1917]">
                No videos published in this category yet.
              </p>
              <p className="font-sans text-xs text-[#665E54]">
                Add YouTube, YouTube Shorts, or TikTok URLs from the Videos section in the Studio CMS.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
              {filteredVideos.map((video) => (
                <VideoEmbedPlayer key={video.id} video={video} />
              ))}
            </div>
          )}

          <div className="mt-12 sm:mt-16 bg-[#ECE6DA] border border-[#1C1917]/12 p-6 sm:p-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#9E472A]">
                CASTING &amp; COLLABORATIONS
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1917]">
                Request audition self-tapes or collaborate on a production.
              </h2>
            </div>
            <Button
              to="/contact"
              variant="primary"
              className="w-full sm:w-auto shrink-0"
              ariaLabel="Contact Rashmi Uprety"
            >
              CONTACT RASHMI →
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
