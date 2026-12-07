import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FormSection } from '../../components/admin/FormSection';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { VideoEmbedPlayer } from '../../components/ui/VideoEmbedPlayer';
import { useAdminData } from '../../context/AdminDataContext';
import { parseAndValidateVideoUrl } from '../../lib/videoEmbed';
import { AdminVideoItem } from '../../types/admin';
import { Plus, Trash2, Star, Eye, ExternalLink, AlertCircle } from 'lucide-react';

export function VideosPage() {
  const {
    videos,
    productions,
    saveVideo,
    deleteVideo,
    toggleVideoStatus,
    toggleVideoFeatured,
    showToast,
  } = useAdminData();

  const [urlInput, setUrlInput] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [relatedProductionId, setRelatedProductionId] = useState('');
  const [category, setCategory] = useState('Theatre Production');
  const [featured, setFeatured] = useState(true);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const parsed = urlInput.trim() ? parseAndValidateVideoUrl(urlInput) : null;

  const handleAddVideo = () => {
    const result = parseAndValidateVideoUrl(urlInput);
    if (!result.valid || !result.platform || !result.embedUrl || !result.videoId) {
      showToast(result.error || 'Invalid video URL', 'danger');
      return;
    }
    if (!title.trim()) {
      showToast('Please enter a video title', 'danger');
      return;
    }

    const newVideo: AdminVideoItem = {
      id: `vid-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      platform: result.platform,
      originalUrl: urlInput.trim(),
      embedUrl: result.embedUrl,
      videoId: result.videoId,
      thumbnail: result.thumbnail,
      aspectRatio: result.aspectRatio || '16:9',
      relatedProductionId: relatedProductionId || undefined,
      category,
      featured,
      status: 'Published',
      sortOrder: videos.length + 1,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    saveVideo(newVideo);
    setUrlInput('');
    setTitle('');
    setDescription('');
    setRelatedProductionId('');
  };

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="YOUTUBE · SHORTS · TIKTOK"
        title="Video Manager"
        subtitle="Paste any YouTube, YouTube Shorts, or TikTok URL to automatically normalize, preview, and publish."
        actions={
          <Link
            to="/showreel"
            className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#1C1917] bg-[#ECE6DA] border border-[#1C1917]/15 hover:border-[#9E472A] flex items-center gap-2"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Showreel</span>
          </Link>
        }
      />

      <div className="space-y-8">
        {/* Add Video Form */}
        <FormSection
          title="Add YouTube or TikTok Video"
          description="Supports standard YouTube links (16:9), YouTube Shorts (9:16), and TikTok videos (9:16)."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                Video URL (YouTube / Shorts / TikTok) *
              </label>
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://youtu.be/... or https://www.tiktok.com/@user/video/..."
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
              {parsed && !parsed.valid && (
                <p className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{parsed.error}</span>
                </p>
              )}
              {parsed && parsed.valid && (
                <p className="mt-2 text-xs text-emerald-800">
                  Detected: <strong className="uppercase">{parsed.platform}</strong> · Aspect Ratio:{' '}
                  <strong>{parsed.aspectRatio}</strong>
                </p>
              )}
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                Video Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Aayojana Number 160 Stage Excerpt"
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                Related Production
              </label>
              <select
                value={relatedProductionId}
                onChange={(e) => setRelatedProductionId(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              >
                <option value="">Standalone / Showreel</option>
                {productions.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.production}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2.5 text-xs text-[#1C1917] cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="w-4 h-4 accent-[#9E472A]"
                />
                <span>Mark as Featured Video</span>
              </label>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief context about this scene, monologue, or stage clip..."
                className="w-full p-3 bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAddVideo}
              className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium bg-[#1C1917] text-[#F5F1E8] hover:bg-[#9E472A] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Publish Video</span>
            </button>
          </div>
        </FormSection>

        {/* Live Preview of URL before publishing */}
        {parsed && parsed.valid && parsed.embedUrl && parsed.videoId && parsed.platform && (
          <div className="space-y-3">
            <span className="block text-[10px] tracking-[0.22em] uppercase text-[#9E472A]">
              LIVE EMBED PREVIEW
            </span>
            <div className="max-w-xl">
              <VideoEmbedPlayer
                video={{
                  id: 'preview',
                  title: title || 'Untitled Video Preview',
                  description,
                  platform: parsed.platform,
                  originalUrl: urlInput,
                  embedUrl: parsed.embedUrl,
                  videoId: parsed.videoId,
                  thumbnail: parsed.thumbnail,
                  aspectRatio: parsed.aspectRatio || '16:9',
                  category,
                  featured,
                  status: 'Published',
                  sortOrder: 0,
                  createdAt: '',
                }}
              />
            </div>
          </div>
        )}

        {/* Existing Published Videos */}
        <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-3">
            <h2 className="font-serif text-2xl text-[#1C1917]">
              Managed Videos ({videos.length})
            </h2>
          </div>

          <div className="space-y-3">
            {videos.map((vid) => (
              <div
                key={vid.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#F5F1E8] border border-[#1C1917]/10"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#9E472A] font-medium">
                      {vid.platform} · {vid.aspectRatio}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleVideoStatus(vid.id)}
                      className="cursor-pointer"
                    >
                      <StatusBadge status={vid.status} />
                    </button>
                  </div>
                  <h3 className="font-serif text-xl text-[#1C1917]">{vid.title}</h3>
                  <a
                    href={vid.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#665E54] hover:text-[#9E472A] truncate max-w-md"
                  >
                    <span className="truncate">{vid.originalUrl}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleVideoFeatured(vid.id)}
                    className={`p-2 border transition-colors cursor-pointer ${
                      vid.featured
                        ? 'bg-[#9E472A] text-[#F5F1E8] border-[#9E472A]'
                        : 'border-[#1C1917]/12 text-[#665E54] hover:text-[#9E472A]'
                    }`}
                    aria-label="Toggle featured video"
                  >
                    <Star className={`w-4 h-4 ${vid.featured ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTargetId(vid.id)}
                    className="p-2 border border-[#1C1917]/12 text-[#665E54] hover:text-red-700 cursor-pointer"
                    aria-label="Delete video"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteVideo(deleteTargetId);
        }}
        title="Remove Video"
        description="Remove this video from the Showreel and associated production page?"
        confirmText="Remove Video"
        isDanger
      />
    </AdminLayout>
  );
}
