import { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FormSection } from '../../components/admin/FormSection';
import { useAdminData } from '../../context/AdminDataContext';
import { IMAGE_REGISTRY } from '../../data/contentData';
import { Save, Image as ImageIcon, X } from 'lucide-react';

export function AboutPageEditor() {
  const { artistProfile, saveArtistProfile } = useAdminData();
  const [form, setForm] = useState(artistProfile);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="BIOGRAPHY & PROFILE"
        title="Biography & Artist Profile"
        subtitle="Edit Rashmi's introduction, biography, theatre journey, physical specs, and portrait."
        actions={
          <button
            type="button"
            onClick={() => saveArtistProfile(form)}
            className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#FFFFFF] bg-[#0A0A0A] hover:bg-[#0A0A0A] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Profile</span>
          </button>
        }
      />

      <div className="space-y-8 max-w-4xl">
        <FormSection
          title="Personal Profile & Specifications"
          description="Displayed on the Homepage, About page, and Contact page."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Profession
              </label>
              <input
                type="text"
                value={form.profession}
                onChange={(e) => setForm({ ...form, profession: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Height
              </label>
              <input
                type="text"
                value={form.height}
                onChange={(e) => setForm({ ...form, height: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Weight
              </label>
              <input
                type="text"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Complexion
              </label>
              <input
                type="text"
                value={form.complexion}
                onChange={(e) => setForm({ ...form, complexion: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
              />
            </div>
          </div>
        </FormSection>

        <FormSection
          title="Homepage Introduction & Biography"
          description="Greeting paragraphs, artist biography, and theatrical journey."
        >
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
              Introduction Paragraphs (one per line)
            </label>
            <textarea
              rows={5}
              value={form.introParagraphs.join('\n')}
              onChange={(e) =>
                setForm({
                  ...form,
                  introParagraphs: e.target.value.split('\n').filter((line) => line.trim()),
                })
              }
              className="w-full p-3.5 bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
            />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
              Full Biography
            </label>
            <textarea
              rows={4}
              value={form.fullBiography}
              onChange={(e) => setForm({ ...form, fullBiography: e.target.value })}
              className="w-full p-3.5 bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
            />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
              Theatre Journey
            </label>
            <textarea
              rows={4}
              value={form.theatreJourney}
              onChange={(e) => setForm({ ...form, theatreJourney: e.target.value })}
              className="w-full p-3.5 bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
            />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#525252] mb-1.5">
              Artistic Interests
            </label>
            <input
              type="text"
              value={form.interests}
              onChange={(e) => setForm({ ...form, interests: e.target.value })}
              className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A]"
            />
          </div>

          <div className="flex items-center gap-4 pt-2">
            <div className="w-24 h-32 bg-[#FFFFFF] p-1 border border-[#0A0A0A]/12">
              <img
                src={form.profileImage}
                alt="Profile portrait"
                className="w-full h-full object-cover object-[center_18%]"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowPhotoPicker(true)}
              className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase font-medium bg-[#FAFAFA] border border-[#0A0A0A]/15 hover:border-[#0A0A0A] flex items-center gap-2 cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Change Profile Portrait</span>
            </button>
          </div>
        </FormSection>
      </div>

      {showPhotoPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/60 backdrop-blur-xs">
          <div className="bg-[#FFFFFF] border border-[#0A0A0A]/15 shadow-2xl max-w-3xl w-full p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#0A0A0A]/10 pb-3">
              <h3 className="text-xl font-serif text-[#0A0A0A]">Select Profile Portrait</h3>
              <button
                type="button"
                onClick={() => setShowPhotoPicker(false)}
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
                    setForm({ ...form, profileImage: asset.src });
                    setShowPhotoPicker(false);
                  }}
                  className="text-left bg-[#F4F4F5] border border-[#0A0A0A]/12 p-2 hover:border-[#0A0A0A] cursor-pointer"
                >
                  <div className="aspect-[3/4] bg-[#E5E5E5] overflow-hidden">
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
