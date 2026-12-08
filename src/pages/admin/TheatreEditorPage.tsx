import { useState, useRef, ChangeEvent } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FormSection } from '../../components/admin/FormSection';
import { useAdminData } from '../../context/AdminDataContext';
import { IMAGE_REGISTRY } from '../../data/contentData';
import { processUploadedPhoto } from '../../lib/imageUpload';
import { ContentStatus, ProductionCategory, PressLinkItem } from '../../types/admin';
import { Save, ArrowLeft, X, Image as ImageIcon, Upload, Plus, Trash2 } from 'lucide-react';

const CATEGORIES: ProductionCategory[] = [
  'Theatre Productions',
  'Solo Performances',
  'Comedy / Satire',
  'Folk Theatre',
  'Other Performances',
];

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || `production-${Date.now()}`;
}

export function TheatreEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { productions, saveProduction, showToast } = useAdminData();
  const coverUploadRef = useRef<HTMLInputElement>(null);
  const galleryUploadRef = useRef<HTMLInputElement>(null);

  const existing = productions.find((t) => t.id === id);

  const [production, setProduction] = useState(existing ? existing.production : '');
  const [subtitle, setSubtitle] = useState(existing?.subtitle ?? '');
  const [category, setCategory] = useState<ProductionCategory>(
    existing ? existing.category : 'Theatre Productions'
  );
  const [character, setCharacter] = useState(existing ? existing.character : '');
  const [director, setDirector] = useState(existing ? existing.director : '');
  const [writer, setWriter] = useState(existing?.writer ?? '');
  const [adaptation, setAdaptation] = useState(existing?.adaptation ?? '');
  const [company, setCompany] = useState(existing ? existing.company : '');
  const [venue, setVenue] = useState(existing ? existing.venue : '');
  const [year, setYear] = useState(existing ? existing.year : '');
  const [description, setDescription] = useState(existing ? existing.description : '');
  const [status, setStatus] = useState<ContentStatus>(existing ? existing.status : 'Published');
  const [featured, setFeatured] = useState<boolean>(existing ? existing.featured : true);
  const [featuredImage, setFeaturedImage] = useState<string | undefined>(existing?.featuredImage);
  const [galleryImages, setGalleryImages] = useState<string[]>(existing?.galleryImages ?? []);
  const [pressLinks, setPressLinks] = useState<PressLinkItem[]>(existing?.pressLinks ?? []);

  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [pickerMode, setPickerMode] = useState<'cover' | 'gallery' | null>(null);

  const handleCoverUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const processed = await processUploadedPhoto(file);
      setFeaturedImage(processed.src);
      showToast('Uploaded cover photograph');
    } catch {
      showToast('Failed to process cover image', 'danger');
    }
  };

  const handleGalleryUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      const results = await Promise.all(Array.from(files).map((f) => processUploadedPhoto(f)));
      setGalleryImages((prev) => [...prev, ...results.map((r) => r.src)]);
      showToast(`Added ${results.length} photo(s) to production gallery`);
    } catch {
      showToast('Failed to process gallery image(s)', 'danger');
    }
  };

  const handleAddPressLink = () => {
    if (!newLinkLabel.trim() || !newLinkUrl.trim()) {
      showToast('Enter both label and URL', 'danger');
      return;
    }
    setPressLinks((prev) => [
      ...prev,
      {
        id: `pl-${Date.now()}`,
        label: newLinkLabel.trim(),
        publication: newLinkLabel.trim(),
        url: newLinkUrl.trim(),
        type: 'news',
      },
    ]);
    setNewLinkLabel('');
    setNewLinkUrl('');
  };

  const handleSave = () => {
    if (!production.trim()) {
      showToast('Please enter a production title', 'danger');
      return;
    }

    saveProduction({
      id: existing ? existing.id : `prod-${Date.now()}`,
      slug: existing ? existing.slug : slugify(production),
      production: production.trim(),
      subtitle: subtitle.trim() || undefined,
      category,
      character: character.trim(),
      director: director.trim(),
      writer: writer.trim() || undefined,
      adaptation: adaptation.trim() || undefined,
      company: company.trim(),
      venue: venue.trim(),
      year: year.trim(),
      description: description.trim(),
      featuredImage,
      galleryImages,
      pressLinks,
      featured,
      sortOrder: existing ? existing.sortOrder : productions.length + 1,
      status,
      lastUpdated: new Date().toISOString().slice(0, 10),
      isMockData: false,
    });
    navigate('/admin/theatre');
  };

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="PRODUCTION EDITOR"
        title={existing ? `Edit: ${existing.production}` : 'Add New Production'}
        subtitle="Manage production credits, cover photography, gallery images, and external press links."
        actions={
          <>
            <Link
              to="/admin/theatre"
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#0A0A0A] bg-[#F4F4F5] border border-[#0A0A0A]/15 hover:border-[#0A0A0A] flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </Link>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#FFFFFF] bg-[#0A0A0A] hover:bg-[#0A0A0A] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Production</span>
            </button>
          </>
        }
      />

      <div className="space-y-8 max-w-4xl">
        <FormSection title="Production Details" description="Title, category, role, credits, and synopsis.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Production Title *
              </label>
              <input
                type="text"
                value={production}
                onChange={(e) => setProduction(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Subtitle
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductionCategory)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Role Played
              </label>
              <input
                type="text"
                value={character}
                onChange={(e) => setCharacter(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Year / Period
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Director
              </label>
              <input
                type="text"
                value={director}
                onChange={(e) => setDirector(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Writer / Original Author
              </label>
              <input
                type="text"
                value={writer}
                onChange={(e) => setWriter(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Adaptation / Dramaturgy
              </label>
              <input
                type="text"
                value={adaptation}
                onChange={(e) => setAdaptation(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Production Company
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Venue
              </label>
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Publish Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ContentStatus)}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs text-[#0A0A0A] cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 accent-[#0A0A0A]"
            />
            <span>Feature this production on Homepage</span>
          </label>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
              Description
            </label>
            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
            />
          </div>
        </FormSection>

        {/* Cover & Gallery Photographs */}
        <FormSection title="Cover & Production Gallery" description="Upload new photographs or pick from the verified registry.">
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-32 h-24 bg-[#E2DACB] p-1 border border-[#0A0A0A]/12 flex items-center justify-center">
              {featuredImage ? (
                <img src={featuredImage} alt="Cover preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-[10px] uppercase text-[#525252]">No Cover</span>
              )}
            </div>

            <input
              ref={coverUploadRef}
              type="file"
              accept="image/*"
              onChange={(e) => void handleCoverUpload(e)}
              className="hidden"
            />

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => coverUploadRef.current?.click()}
                className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase font-medium bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#0A0A0A] flex items-center gap-2 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Cover</span>
              </button>
              <button
                type="button"
                onClick={() => setPickerMode('cover')}
                className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase font-medium bg-[#FAFAFA] border border-[#0A0A0A]/15 hover:border-[#0A0A0A] flex items-center gap-2 cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Pick Cover</span>
              </button>
              {featuredImage && (
                <button
                  type="button"
                  onClick={() => setFeaturedImage(undefined)}
                  className="px-3 py-2.5 text-[11px] uppercase text-red-700 border border-red-700/20 cursor-pointer"
                >
                  Clear Cover
                </button>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#0A0A0A]/10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#525252]">
                Gallery Photos ({galleryImages.length})
              </span>
              <input
                ref={galleryUploadRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => void handleGalleryUpload(e)}
                className="hidden"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => galleryUploadRef.current?.click()}
                  className="px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase bg-[#0A0A0A] text-[#FFFFFF] cursor-pointer"
                >
                  + Upload Gallery
                </button>
                <button
                  type="button"
                  onClick={() => setPickerMode('gallery')}
                  className="px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase bg-[#FAFAFA] border border-[#0A0A0A]/15 cursor-pointer"
                >
                  + From Library
                </button>
              </div>
            </div>

            {galleryImages.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {galleryImages.map((img, i) => (
                  <div key={i} className="relative aspect-square bg-[#E2DACB] border border-[#0A0A0A]/12 group">
                    <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setGalleryImages((prev) => prev.filter((_, idx) => idx !== i))}
                      className="absolute top-1 right-1 p-1 bg-[#0A0A0A]/80 text-white hover:bg-red-700 cursor-pointer"
                      aria-label="Remove gallery photo"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </FormSection>

        {/* Press Coverage Links */}
        <FormSection title="Press & News Coverage" description="External links displayed on the production detail page.">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={newLinkLabel}
              onChange={(e) => setNewLinkLabel(e.target.value)}
              placeholder="Publication name"
              className="p-2.5 min-h-[42px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-sm"
            />
            <input
              type="url"
              value={newLinkUrl}
              onChange={(e) => setNewLinkUrl(e.target.value)}
              placeholder="https://..."
              className="p-2.5 min-h-[42px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-sm"
            />
            <button
              type="button"
              onClick={handleAddPressLink}
              className="px-4 py-2.5 bg-[#0A0A0A] text-[#FFFFFF] text-[11px] tracking-[0.16em] uppercase hover:bg-[#0A0A0A] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Link</span>
            </button>
          </div>

          {pressLinks.length > 0 && (
            <div className="space-y-2 pt-2">
              {pressLinks.map((link) => (
                <div
                  key={link.id}
                  className="flex items-center justify-between p-2.5 bg-[#FFFFFF] border border-[#0A0A0A]/10 text-xs"
                >
                  <span className="truncate">
                    <strong>{link.label}</strong> — {link.url}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPressLinks((prev) => prev.filter((l) => l.id !== link.id))}
                    className="text-[#525252] hover:text-red-700 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </FormSection>
      </div>

      {pickerMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/60 backdrop-blur-xs">
          <div className="bg-[#FFFFFF] border border-[#0A0A0A]/15 shadow-2xl max-w-3xl w-full p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#0A0A0A]/10 pb-3">
              <h3 className="text-xl font-serif text-[#0A0A0A]">
                {pickerMode === 'cover' ? 'Select Cover Photograph' : 'Add to Production Gallery'}
              </h3>
              <button
                type="button"
                onClick={() => setPickerMode(null)}
                className="text-[#525252] hover:text-[#0A0A0A] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.values(IMAGE_REGISTRY).map((asset) => (
                <button
                  type="button"
                  key={asset.imageId}
                  onClick={() => {
                    if (pickerMode === 'cover') {
                      setFeaturedImage(asset.src);
                    } else {
                      setGalleryImages((prev) => [...prev, asset.src]);
                    }
                    setPickerMode(null);
                  }}
                  className="text-left bg-[#F4F4F5] border border-[#0A0A0A]/12 p-2 hover:border-[#0A0A0A] cursor-pointer"
                >
                  <div className="aspect-[3/4] bg-[#E2DACB] overflow-hidden">
                    <img
                      src={asset.src}
                      alt={asset.alt}
                      className="w-full h-full object-cover object-[center_18%]"
                    />
                  </div>
                  <span className="block pt-2 text-[11px] text-[#0A0A0A] truncate">
                    {asset.project || asset.filename}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
