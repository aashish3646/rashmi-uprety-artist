import { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FilterBar } from '../../components/admin/FilterBar';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { useAdminData } from '../../context/AdminDataContext';
import { processUploadedPhoto } from '../../lib/imageUpload';
import { ImageCategory, CollectionPhoto } from '../../types/admin';
import {
  Plus,
  Upload,
  ArrowUp,
  ArrowDown,
  Trash2,
  Star,
  Image as ImageIcon,
  X,
  Eye,
  FolderPlus,
  Check,
} from 'lucide-react';

export function GalleryManagerPage() {
  const {
    galleryCollections,
    createCollection,
    updateCollection,
    deleteCollection,
    addPhotosToCollection,
    removePhotoFromCollection,
    updateCollectionPhotoCaption,
    movePhotoInCollection,
    mediaAssets,
    reorderMediaInCategory,
    toggleMediaFeatured,
    deleteMediaAsset,
    showToast,
  } = useAdminData();

  const [tab, setTab] = useState<'moments' | 'archive'>('moments');
  const [selectedColId, setSelectedColId] = useState<string>(
    galleryCollections[0]?.id ?? ''
  );
  const [isCreatingTopic, setIsCreatingTopic] = useState(false);
  const [newTopic, setNewTopic] = useState('');
  const [newTag, setNewTag] = useState('Stage Act');
  const [newYear, setNewYear] = useState(new Date().getFullYear().toString());
  const [newDesc, setNewDesc] = useState('');

  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showArchivePicker, setShowArchivePicker] = useState(false);
  const [deleteColId, setDeleteColId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Archive plate order tab state
  const [activeCategory, setActiveCategory] = useState<ImageCategory>('portrait');
  const categoryItems = mediaAssets.filter((i) => i.category === activeCategory);

  const selectedCollection =
    galleryCollections.find((c) => c.id === selectedColId) ?? galleryCollections[0] ?? null;

  const handleCreateTopic = () => {
    if (!newTopic.trim()) {
      showToast('Please enter a topic title for this moment', 'danger');
      return;
    }
    const created = createCollection({
      topic: newTopic,
      tag: newTag,
      description: newDesc,
      year: newYear,
    });
    setSelectedColId(created.id);
    setNewTopic('');
    setNewDesc('');
    setIsCreatingTopic(false);
  };

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0 || !selectedCollection) return;
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      showToast('Please select image files (JPG, PNG, WebP)', 'danger');
      return;
    }

    setIsUploading(true);
    try {
      const processed: CollectionPhoto[] = await Promise.all(
        imageFiles.map((file) => processUploadedPhoto(file))
      );
      addPhotosToCollection(selectedCollection.id, processed);
    } catch {
      showToast('Could not process one or more selected images', 'danger');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    void handleFilesSelected(e.dataTransfer.files);
  };

  const categories: { label: string; value: ImageCategory }[] = [
    { label: 'Portraits', value: 'portrait' },
    { label: 'Editorial', value: 'editorial' },
    { label: 'Theatre', value: 'theatre' },
    { label: 'Screen', value: 'work' },
    { label: 'Showreel', value: 'showreel' },
    { label: 'On Set', value: 'behind-the-scenes' },
  ];

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="EXHIBITION & MOMENTS CURATION"
        title="Gallery Manager"
        subtitle="Create topic sections like “Photos from This Act” and upload photos of the moment directly."
        actions={
          <>
            <Link
              to="/gallery"
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#1C1917] bg-[#ECE6DA] border border-[#1C1917]/15 hover:border-[#9E472A] flex items-center gap-2"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview Gallery</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setTab('moments');
                setIsCreatingTopic(true);
              }}
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#F5F1E8] bg-[#1C1917] hover:bg-[#9E472A] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Topic</span>
            </button>
          </>
        }
      />

      {/* Mode Switcher */}
      <FilterBar>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('moments')}
            className={`px-4 py-2 min-h-[40px] text-[11px] tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer ${
              tab === 'moments'
                ? 'bg-[#1C1917] text-[#F5F1E8]'
                : 'bg-[#F5F1E8] text-[#665E54] border border-[#1C1917]/12 hover:text-[#1C1917]'
            }`}
          >
            Acts &amp; Moments ({galleryCollections.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('archive')}
            className={`px-4 py-2 min-h-[40px] text-[11px] tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer ${
              tab === 'archive'
                ? 'bg-[#1C1917] text-[#F5F1E8]'
                : 'bg-[#F5F1E8] text-[#665E54] border border-[#1C1917]/12 hover:text-[#1C1917]'
            }`}
          >
            Archive Plate Order
          </button>
        </div>
        <span className="text-[11px] tracking-[0.18em] uppercase text-[#665E54]">
          {tab === 'moments'
            ? 'Custom topic folders & instant photo uploads'
            : 'Reorder base registry plates'}
        </span>
      </FilterBar>

      {tab === 'moments' ? (
        <div className="space-y-6">
          {/* New Topic Creation Card */}
          {isCreatingTopic && (
            <div className="bg-[#ECE6DA] border border-[#9E472A]/40 p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <FolderPlus className="w-4 h-4 text-[#9E472A]" />
                  <h2 className="font-serif text-2xl text-[#1C1917]">
                    Create New Moment / Act Topic
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCreatingTopic(false)}
                  className="text-[#665E54] hover:text-[#1C1917] p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#665E54] mb-1.5">
                    Topic Title *
                  </label>
                  <input
                    type="text"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    placeholder="e.g. Photos from Act II Rehearsal"
                    className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#665E54] mb-1.5">
                    Section Tag
                  </label>
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Stage Act / Set / Event"
                    className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#665E54] mb-1.5">
                    Year
                  </label>
                  <input
                    type="text"
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#665E54] mb-1.5">
                  Moment Note / Story
                </label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Write a brief note about this act, film shoot, or moment..."
                  className="w-full p-3 bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreatingTopic(false)}
                  className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase text-[#1C1917] border border-[#1C1917]/15 bg-[#F5F1E8] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateTopic}
                  className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium bg-[#9E472A] text-[#F5F1E8] hover:bg-[#1C1917] transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Create Topic</span>
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Topic Selector Column */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] tracking-[0.24em] uppercase text-[#665E54]">
                  CURATED TOPICS ({galleryCollections.length})
                </span>
              </div>

              <div className="space-y-2.5">
                {galleryCollections.map((col) => {
                  const active = selectedCollection?.id === col.id;
                  return (
                    <button
                      type="button"
                      key={col.id}
                      onClick={() => setSelectedColId(col.id)}
                      className={`w-full text-left p-4 border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1C1917] text-[#F5F1E8] border-[#1C1917]'
                          : 'bg-[#ECE6DA] text-[#1C1917] border-[#1C1917]/12 hover:border-[#9E472A]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-[10px] tracking-[0.2em] uppercase ${
                            active ? 'text-[#D69F83]' : 'text-[#9E472A]'
                          }`}
                        >
                          {col.tag} · {col.year}
                        </span>
                        <span
                          className={`text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 border ${
                            active
                              ? 'border-[#F5F1E8]/20 text-[#F5F1E8]/80'
                              : 'border-[#1C1917]/15 text-[#665E54]'
                          }`}
                        >
                          {col.photos.length} photos
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-light leading-snug">{col.topic}</h3>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Topic Workspace */}
            <div className="lg:col-span-8 space-y-6">
              {selectedCollection ? (
                <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-5 sm:p-7 space-y-6">
                  {/* Topic Metadata Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1C1917]/10 pb-5">
                    <div className="space-y-1">
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[#9E472A]">
                        EDITING TOPIC SECTION
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
                        {selectedCollection.topic}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateCollection({
                            ...selectedCollection,
                            status:
                              selectedCollection.status === 'Published' ? 'Draft' : 'Published',
                          })
                        }
                        className="cursor-pointer"
                        title="Toggle Published / Draft"
                      >
                        <StatusBadge status={selectedCollection.status} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteColId(selectedCollection.id)}
                        className="p-2 text-[#665E54] hover:text-red-700 border border-[#1C1917]/12 bg-[#F5F1E8] cursor-pointer"
                        aria-label="Delete topic"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Topic Details Form */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1">
                        Topic Title
                      </label>
                      <input
                        type="text"
                        value={selectedCollection.topic}
                        onChange={(e) =>
                          updateCollection({ ...selectedCollection, topic: e.target.value })
                        }
                        className="w-full p-2.5 min-h-[42px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1">
                        Tag
                      </label>
                      <input
                        type="text"
                        value={selectedCollection.tag}
                        onChange={(e) =>
                          updateCollection({ ...selectedCollection, tag: e.target.value })
                        }
                        className="w-full p-2.5 min-h-[42px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1">
                        Year
                      </label>
                      <input
                        type="text"
                        value={selectedCollection.year}
                        onChange={(e) =>
                          updateCollection({ ...selectedCollection, year: e.target.value })
                        }
                        className="w-full p-2.5 min-h-[42px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1">
                      Moment Description
                    </label>
                    <textarea
                      rows={2}
                      value={selectedCollection.description}
                      onChange={(e) =>
                        updateCollection({ ...selectedCollection, description: e.target.value })
                      }
                      className="w-full p-2.5 bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                    />
                  </div>

                  {/* Direct Photo Upload Dropzone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed p-6 text-center transition-colors ${
                      isDragging
                        ? 'border-[#9E472A] bg-[#9E472A]/8'
                        : 'border-[#1C1917]/20 bg-[#F5F1E8]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        void handleFilesSelected(e.target.files)
                      }
                      className="hidden"
                    />
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-11 h-11 bg-[#ECE6DA] border border-[#1C1917]/12 flex items-center justify-center text-[#9E472A]">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-serif text-xl text-[#1C1917]">
                          {isUploading
                            ? 'Optimizing & Adding Photos...'
                            : 'Upload Photos of This Moment'}
                        </p>
                        <p className="text-xs text-[#665E54]">
                          Drag and drop images here, select from your device, or pick existing plates from the archive.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <button
                          type="button"
                          disabled={isUploading}
                          onClick={() => fileInputRef.current?.click()}
                          className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium bg-[#1C1917] text-[#F5F1E8] hover:bg-[#9E472A] transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Choose Files</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowArchivePicker(true)}
                          className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium bg-[#ECE6DA] border border-[#1C1917]/15 text-[#1C1917] hover:border-[#9E472A] flex items-center gap-2 cursor-pointer"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Pick from Archive</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Photos inside this Topic */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[#665E54]">
                        PHOTOS IN THIS TOPIC ({selectedCollection.photos.length})
                      </span>
                    </div>

                    {selectedCollection.photos.length === 0 ? (
                      <div className="p-8 text-center bg-[#F5F1E8] border border-[#1C1917]/10 text-xs text-[#665E54]">
                        No photos uploaded to this topic yet. Use “Choose Files” above to add moments.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {selectedCollection.photos.map((photo, index) => (
                          <div
                            key={photo.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-[#F5F1E8] border border-[#1C1917]/10"
                          >
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              <span className="text-[11px] font-mono text-[#9E472A] shrink-0">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <div className="w-14 h-16 bg-[#E2DACB] overflow-hidden border border-[#1C1917]/12 shrink-0">
                                <img
                                  src={photo.src}
                                  alt={photo.caption}
                                  className="w-full h-full object-cover object-[center_20%]"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <input
                                  type="text"
                                  value={photo.caption}
                                  onChange={(e) =>
                                    updateCollectionPhotoCaption(
                                      selectedCollection.id,
                                      photo.id,
                                      e.target.value
                                    )
                                  }
                                  placeholder="Add moment caption..."
                                  className="w-full px-2.5 py-1.5 bg-[#FAF8F3] border border-[#1C1917]/12 text-xs text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
                                />
                                <span className="block text-[10px] uppercase tracking-wider text-[#665E54] mt-1">
                                  {photo.orientation} · Added {photo.addedAt}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center justify-end gap-1.5 shrink-0">
                              <button
                                type="button"
                                disabled={index === 0}
                                onClick={() =>
                                  movePhotoInCollection(selectedCollection.id, index, index - 1)
                                }
                                className="p-2 border border-[#1C1917]/12 text-[#1C1917] hover:border-[#9E472A] disabled:opacity-30 cursor-pointer"
                                aria-label="Move photo up"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={index === selectedCollection.photos.length - 1}
                                onClick={() =>
                                  movePhotoInCollection(selectedCollection.id, index, index + 1)
                                }
                                className="p-2 border border-[#1C1917]/12 text-[#1C1917] hover:border-[#9E472A] disabled:opacity-30 cursor-pointer"
                                aria-label="Move photo down"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  removePhotoFromCollection(selectedCollection.id, photo.id)
                                }
                                className="p-2 border border-[#1C1917]/12 text-[#665E54] hover:text-red-700 cursor-pointer"
                                aria-label="Remove photo from topic"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-12 text-center text-sm text-[#665E54]">
                  Select or create a topic to begin uploading moment photos.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Archive Plate Order Tab */
        <div className="space-y-6">
          <FilterBar>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full pb-1 sm:pb-0">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-3.5 py-2 min-h-[38px] text-[11px] tracking-[0.18em] uppercase font-medium font-sans whitespace-nowrap transition-colors cursor-pointer ${
                    activeCategory === cat.value
                      ? 'bg-[#1C1917] text-[#F5F1E8]'
                      : 'bg-[#F5F1E8] text-[#665E54] border border-[#1C1917]/12 hover:text-[#1C1917]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </FilterBar>

          <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-5 sm:p-6 space-y-4 font-sans">
            <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-3">
              <span className="text-[11px] font-medium text-[#665E54] uppercase tracking-[0.2em]">
                {activeCategory} · {categoryItems.length} Plates
              </span>
            </div>

            {categoryItems.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#665E54]">
                No archival plates assigned to {activeCategory}.
              </div>
            ) : (
              <div className="space-y-3">
                {categoryItems.map((asset, index) => (
                  <div
                    key={asset.id}
                    className="flex items-center justify-between gap-3 p-3 bg-[#F5F1E8] border border-[#1C1917]/10"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <span className="text-[11px] font-mono text-[#9E472A] shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="w-12 h-14 bg-[#E2DACB] overflow-hidden border border-[#1C1917]/12 shrink-0">
                        <img
                          src={asset.src}
                          alt={asset.altText}
                          className="w-full h-full object-cover object-[center_18%]"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-medium text-[#1C1917] block truncate">
                          {asset.project || asset.filename}
                        </span>
                        <span className="text-[11px] text-[#665E54] block truncate">
                          {asset.dimensions} · {asset.orientation}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => reorderMediaInCategory(activeCategory, index, index - 1)}
                        className="p-2 border border-[#1C1917]/12 text-[#1C1917] hover:border-[#9E472A] disabled:opacity-30 cursor-pointer"
                        aria-label="Move up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={index === categoryItems.length - 1}
                        onClick={() => reorderMediaInCategory(activeCategory, index, index + 1)}
                        className="p-2 border border-[#1C1917]/12 text-[#1C1917] hover:border-[#9E472A] disabled:opacity-30 cursor-pointer"
                        aria-label="Move down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMediaFeatured(asset.id)}
                        className={`p-2 border transition-colors cursor-pointer ${
                          asset.isFeatured
                            ? 'bg-[#9E472A] text-[#F5F1E8] border-[#9E472A]'
                            : 'border-[#1C1917]/12 text-[#665E54] hover:text-[#9E472A]'
                        }`}
                        aria-label="Toggle featured"
                      >
                        <Star className={`w-3.5 h-3.5 ${asset.isFeatured ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMediaAsset(asset.id)}
                        className="p-2 border border-[#1C1917]/12 text-[#665E54] hover:text-red-700 cursor-pointer"
                        aria-label="Remove plate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Pick Existing Plates from Archive Modal */}
      {showArchivePicker && selectedCollection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/60 backdrop-blur-xs">
          <div className="bg-[#F5F1E8] border border-[#1C1917]/15 shadow-2xl max-w-3xl w-full p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-3">
              <div>
                <h3 className="text-xl font-serif text-[#1C1917]">
                  Add Archive Plate to “{selectedCollection.topic}”
                </h3>
                <p className="text-xs text-[#665E54]">
                  Click any photograph below to include it in this moment.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowArchivePicker(false)}
                className="text-[#665E54] hover:text-[#1C1917] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {mediaAssets.map((asset) => (
                <button
                  type="button"
                  key={asset.id}
                  onClick={() => {
                    addPhotosToCollection(selectedCollection.id, [
                      {
                        id: `cp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        src: asset.src,
                        caption: asset.altText,
                        orientation: asset.orientation,
                        addedAt: new Date().toISOString().slice(0, 10),
                      },
                    ]);
                    setShowArchivePicker(false);
                  }}
                  className="text-left bg-[#ECE6DA] border border-[#1C1917]/12 p-2 hover:border-[#9E472A] cursor-pointer"
                >
                  <div className="aspect-[3/4] bg-[#E2DACB] overflow-hidden">
                    <img
                      src={asset.src}
                      alt={asset.altText}
                      className="w-full h-full object-cover object-[center_18%]"
                    />
                  </div>
                  <span className="block pt-2 text-[11px] text-[#1C1917] truncate">
                    {asset.project || asset.filename}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteColId)}
        onClose={() => setDeleteColId(null)}
        onConfirm={() => {
          if (deleteColId) {
            deleteCollection(deleteColId);
            const remaining = galleryCollections.filter((c) => c.id !== deleteColId);
            setSelectedColId(remaining[0]?.id ?? '');
          }
        }}
        title="Delete Topic Section"
        description="Remove this topic collection and its curated moment sequence from the gallery?"
        confirmText="Delete Topic"
        isDanger
      />
    </AdminLayout>
  );
}
