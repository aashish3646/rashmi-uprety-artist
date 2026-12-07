import { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FilterBar } from '../../components/admin/FilterBar';
import { SearchBar } from '../../components/admin/SearchBar';
import { MediaGrid } from '../../components/admin/MediaGrid';
import { MediaDetails } from '../../components/admin/MediaDetails';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { useAdminData } from '../../context/AdminDataContext';
import { Upload } from 'lucide-react';

export function MediaLibraryPage() {
  const { mediaAssets, updateMediaAlt, toggleMediaFeatured, deleteMediaAsset, showToast } =
    useAdminData();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedId, setSelectedId] = useState<string | null>(mediaAssets[0]?.id ?? null);
  const [removeTargetId, setRemoveTargetId] = useState<string | null>(null);

  const filteredAssets = mediaAssets.filter((asset) => {
    const matchesSearch =
      asset.filename.toLowerCase().includes(search.toLowerCase()) ||
      asset.altText.toLowerCase().includes(search.toLowerCase()) ||
      (asset.project || '').toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || asset.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const selectedAsset = mediaAssets.find((a) => a.id === selectedId) ?? null;

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="ARCHIVE ASSETS"
        title="Media Library"
        subtitle="Inspect WebP archival plates, edit accessibility descriptions, and curate featured photography."
        actions={
          <button
            type="button"
            onClick={() =>
              showToast('All 15 WebP plates are synced from local registry', 'info')
            }
            className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#F5F1E8] bg-[#1C1917] hover:bg-[#9E472A] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Sync Plates</span>
          </button>
        }
      />

      <FilterBar>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search plates by project, filename, or alt..."
        />
        <div className="flex items-center gap-3">
          <label className="text-[11px] tracking-[0.18em] uppercase text-[#665E54] font-sans">
            Category:
          </label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 min-h-[42px] bg-[#FAF8F3] border border-[#1C1917]/15 text-sm sm:text-xs font-sans text-[#1C1917] capitalize focus:outline-none focus:border-[#9E472A]"
          >
            <option value="All">All Categories</option>
            <option value="portrait">Portraits</option>
            <option value="editorial">Editorial</option>
            <option value="theatre">Theatre</option>
            <option value="work">Work / Film</option>
            <option value="showreel">Showreel</option>
            <option value="behind-the-scenes">On Set</option>
          </select>
        </div>
      </FilterBar>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <div className="lg:col-span-8">
          <MediaGrid
            assets={filteredAssets}
            selectedId={selectedAsset?.id}
            onSelectAsset={(asset) => setSelectedId(asset.id)}
          />
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <MediaDetails
            asset={selectedAsset}
            onClose={() => setSelectedId(null)}
            onUpdateAlt={updateMediaAlt}
            onToggleFeatured={toggleMediaFeatured}
            onRemove={(id) => setRemoveTargetId(id)}
          />
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(removeTargetId)}
        onClose={() => setRemoveTargetId(null)}
        onConfirm={() => {
          if (removeTargetId) {
            deleteMediaAsset(removeTargetId);
            if (selectedId === removeTargetId) setSelectedId(null);
          }
        }}
        title="Remove Plate from Library"
        description="This removes the plate from the Studio CMS library index. You can restore defaults anytime under Site Settings."
        confirmText="Remove Plate"
        isDanger
      />
    </AdminLayout>
  );
}
