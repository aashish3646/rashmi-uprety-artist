import { Link } from 'react-router-dom';
import {
  Theater,
  Image as ImageIcon,
  Video,
  Star,
  ArrowUpRight,
  Plus,
  ExternalLink,
  Link2,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { StatCard } from '../../components/admin/StatCard';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { useAdminData } from '../../context/AdminDataContext';

export function DashboardPage() {
  const {
    productions,
    mediaAssets,
    videos,
    activities,
    toggleProductionStatus,
  } = useAdminData();

  const featuredWorksCount =
    productions.filter((p) => p.featured).length + videos.filter((v) => v.featured).length;

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="STUDIO OVERVIEW"
        title="Rashmi Uprety CMS"
        subtitle="Independently manage theatre productions, photographs, YouTube & TikTok videos, press links, and biography."
        actions={
          <>
            <Link
              to="/admin/theatre/new"
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium bg-[#1C1917] text-[#F5F1E8] hover:bg-[#9E472A] transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Production</span>
            </Link>
            <Link
              to="/"
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium bg-[#ECE6DA] border border-[#1C1917]/15 text-[#1C1917] hover:border-[#9E472A] hover:text-[#9E472A] transition-colors inline-flex items-center gap-2"
            >
              <span>Live Portfolio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </>
        }
      />

      {/* Live KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8">
        <StatCard
          title="Total Productions"
          value={productions.length}
          icon={Theater}
          description="Stage & festival works"
          to="/admin/theatre"
        />
        <StatCard
          title="Total Photographs"
          value={mediaAssets.length}
          icon={ImageIcon}
          description="Optimized WebP archive"
          to="/admin/gallery"
        />
        <StatCard
          title="Total Videos"
          value={videos.length}
          icon={Video}
          description="YouTube & TikTok embeds"
          to="/admin/videos"
        />
        <StatCard
          title="Featured Works"
          value={featuredWorksCount}
          icon={Star}
          description="Highlighted on portfolio"
          to="/admin/theatre"
        />
      </div>

      {/* Quick-Add Studio Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
        <Link
          to="/admin/videos"
          className="bg-[#ECE6DA] border border-[#1C1917]/12 p-4 flex items-center justify-between hover:border-[#9E472A] transition-colors group"
        >
          <div className="flex items-center gap-3">
            <Video className="w-4 h-4 text-[#9E472A]" />
            <div>
              <span className="block text-xs font-medium text-[#1C1917]">Add Video URL</span>
              <span className="block text-[11px] text-[#665E54]">YouTube, Shorts, or TikTok</span>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#665E54] group-hover:text-[#9E472A]" />
        </Link>

        <Link
          to="/admin/gallery"
          className="bg-[#ECE6DA] border border-[#1C1917]/12 p-4 flex items-center justify-between hover:border-[#9E472A] transition-colors group"
        >
          <div className="flex items-center gap-3">
            <ImageIcon className="w-4 h-4 text-[#9E472A]" />
            <div>
              <span className="block text-xs font-medium text-[#1C1917]">Upload Gallery Moments</span>
              <span className="block text-[11px] text-[#665E54]">Create topics &amp; upload photos</span>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#665E54] group-hover:text-[#9E472A]" />
        </Link>

        <Link
          to="/admin/press"
          className="bg-[#ECE6DA] border border-[#1C1917]/12 p-4 flex items-center justify-between hover:border-[#9E472A] transition-colors group"
        >
          <div className="flex items-center gap-3">
            <Link2 className="w-4 h-4 text-[#9E472A]" />
            <div>
              <span className="block text-xs font-medium text-[#1C1917]">Manage Press &amp; Links</span>
              <span className="block text-[11px] text-[#665E54]">News, interviews &amp; articles</span>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#665E54] group-hover:text-[#9E472A]" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Productions Status */}
        <div className="lg:col-span-7 bg-[#ECE6DA] border border-[#1C1917]/12 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-4">
            <div>
              <h2 className="text-xl font-serif font-light text-[#1C1917]">
                Productions Archive
              </h2>
              <p className="text-xs text-[#665E54] font-sans">
                Toggle publication status or edit credits and photos
              </p>
            </div>
            <Link
              to="/admin/theatre"
              className="text-[11px] tracking-[0.18em] uppercase font-medium text-[#9E472A] hover:underline flex items-center gap-1"
            >
              <span>Manage All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#1C1917]/10">
            {[...productions]
              .sort((a, b) => a.sortOrder - b.sortOrder)
              .map((prod) => (
                <div
                  key={prod.id}
                  className="py-3.5 flex flex-wrap items-center justify-between gap-3 font-sans"
                >
                  <div className="min-w-0">
                    <span className="text-sm font-medium text-[#1C1917] block truncate">
                      {prod.production}
                    </span>
                    <span className="text-[11px] text-[#665E54]">{prod.category}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleProductionStatus(prod.id)}
                      className="cursor-pointer"
                    >
                      <StatusBadge status={prod.status} />
                    </button>
                    <Link
                      to={`/admin/theatre/${prod.id}`}
                      className="text-[11px] tracking-[0.16em] uppercase text-[#1C1917] hover:text-[#9E472A] underline"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Recent Content Updates */}
        <div className="lg:col-span-5 bg-[#ECE6DA] border border-[#1C1917]/12 p-5 sm:p-6 space-y-4">
          <div className="border-b border-[#1C1917]/10 pb-3">
            <h2 className="text-xl font-serif font-light text-[#1C1917]">Recent Content Updates</h2>
          </div>

          <div className="space-y-3.5">
            {activities.slice(0, 6).map((act) => (
              <div key={act.id} className="text-xs font-sans space-y-0.5 border-l-2 border-[#9E472A]/40 pl-3">
                <p className="text-[#1C1917]">{act.text}</p>
                <div className="flex items-center gap-2 text-[10px] tracking-wider uppercase text-[#665E54]">
                  <span>{act.time}</span>
                  <span>·</span>
                  <span>{act.user}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
