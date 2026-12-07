import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FormSection } from '../../components/admin/FormSection';
import { useAdminData } from '../../context/AdminDataContext';
import { IMAGE_REGISTRY } from '../../data/contentData';
import { ContentStatus } from '../../types/admin';
import { Save, ArrowLeft, X, Image as ImageIcon } from 'lucide-react';
import defaultProjectImg from '../../assets/images/PMB04429.webp';

export function ProjectEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, saveProject, showToast } = useAdminData();

  const existing = projects.find((p) => p.id === id);

  const [title, setTitle] = useState(existing ? existing.title : '');
  const [category, setCategory] = useState<'Film' | 'Short Film' | 'Drama' | 'Commercial'>(
    existing ? existing.category : 'Film'
  );
  const [role, setRole] = useState(existing ? existing.role : '');
  const [year, setYear] = useState(existing ? existing.year : new Date().getFullYear().toString());
  const [description, setDescription] = useState(existing ? existing.description : '');
  const [status, setStatus] = useState<ContentStatus>(existing ? existing.status : 'Draft');
  const [featuredImage, setFeaturedImage] = useState(
    existing ? existing.featuredImage : defaultProjectImg
  );
  const [showMediaPicker, setShowMediaPicker] = useState(false);

  const handleSave = () => {
    if (!title.trim()) {
      showToast('Please enter a project title', 'danger');
      return;
    }

    saveProject({
      id: existing ? existing.id : `proj-${Date.now()}`,
      title: title.trim(),
      category,
      role: role.trim() || 'Lead Role',
      year: year.trim() || new Date().getFullYear().toString(),
      description: description.trim(),
      featuredImage,
      galleryImages: existing?.galleryImages ?? [featuredImage],
      status,
      lastUpdated: new Date().toISOString().slice(0, 10),
      isMockData: false,
    });
    navigate('/admin/projects');
  };

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="SCREEN CREDIT EDITOR"
        title={existing ? `Edit: ${existing.title}` : 'Create New Project'}
        subtitle="Specify screen credit metadata, role, release year, and featured photograph."
        actions={
          <>
            <Link
              to="/admin/projects"
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#1C1917] bg-[#ECE6DA] border border-[#1C1917]/15 hover:border-[#9E472A] flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </Link>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#F5F1E8] bg-[#1C1917] hover:bg-[#9E472A] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Project</span>
            </button>
          </>
        }
      />

      <div className="space-y-8 max-w-4xl">
        <FormSection title="Project Details" description="Title, medium category, and character billing.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Project Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. The Unspoken Solitude"
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              >
                <option value="Film">Film</option>
                <option value="Short Film">Short Film</option>
                <option value="Drama">Drama</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Character / Role
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Lead Role"
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Release Year
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Publish Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ContentStatus)}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
              Synopsis
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
            />
          </div>
        </FormSection>

        <FormSection title="Featured Plate" description="Choose cover photography from the archive registry.">
          <div className="flex items-center gap-4">
            <div className="w-24 h-32 bg-[#E2DACB] p-1 border border-[#1C1917]/12">
              <img
                src={featuredImage}
                alt="Project key art"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowMediaPicker(true)}
              className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase font-medium text-[#1C1917] bg-[#FAF8F3] border border-[#1C1917]/15 hover:border-[#9E472A] flex items-center gap-2 cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Choose Cover Plate</span>
            </button>
          </div>
        </FormSection>
      </div>

      {showMediaPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/60 backdrop-blur-xs">
          <div className="bg-[#F5F1E8] border border-[#1C1917]/15 shadow-2xl max-w-3xl w-full p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-3">
              <h3 className="text-xl font-serif text-[#1C1917]">Select Cover Plate</h3>
              <button
                type="button"
                onClick={() => setShowMediaPicker(false)}
                className="text-[#665E54] hover:text-[#1C1917] p-1 cursor-pointer"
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
                    setFeaturedImage(asset.src);
                    setShowMediaPicker(false);
                  }}
                  className="text-left bg-[#ECE6DA] border border-[#1C1917]/12 p-2 hover:border-[#9E472A] cursor-pointer"
                >
                  <div className="aspect-[3/4] bg-[#E2DACB] overflow-hidden">
                    <img
                      src={asset.src}
                      alt={asset.alt}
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
    </AdminLayout>
  );
}
