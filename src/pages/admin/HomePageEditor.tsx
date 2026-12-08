import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FormSection } from '../../components/admin/FormSection';
import { useAdminData } from '../../context/AdminDataContext';
import { IMAGE_REGISTRY } from '../../data/contentData';
import { Save, Eye, Image as ImageIcon, X } from 'lucide-react';

export function HomePageEditor() {
  const { homeConfig, saveHomeConfig } = useAdminData();
  const [draft, setDraft] = useState(homeConfig);
  const [activeSelectorTarget, setActiveSelectorTarget] = useState<
    'heroImgKey' | 'introImgKey' | 'theatreImgKey' | 'showreelImgKey' | 'contactImgKey' | null
  >(null);

  const heroAsset = IMAGE_REGISTRY[draft.heroImgKey] ?? IMAGE_REGISTRY['main-photo'];
  const introAsset = IMAGE_REGISTRY[draft.introImgKey] ?? IMAGE_REGISTRY['portrait-editorial'];
  const theatreAsset = IMAGE_REGISTRY[draft.theatreImgKey] ?? IMAGE_REGISTRY['theatre-stage-1'];
  const showreelAsset = IMAGE_REGISTRY[draft.showreelImgKey] ?? IMAGE_REGISTRY['showreel-img9578'];
  const contactAsset = IMAGE_REGISTRY[draft.contactImgKey] ?? IMAGE_REGISTRY['contact-img9625'];

  const toggleSection = (sec: string) => {
    setDraft((prev) => ({
      ...prev,
      visibleSections: {
        ...prev.visibleSections,
        [sec]: !prev.visibleSections[sec],
      },
    }));
  };

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="MONOGRAPH EDITOR"
        title="Home Page Monograph"
        subtitle="Configure hero typography, artist introduction quote, section visibility, and plate assignments."
        actions={
          <>
            <Link
              to="/"
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#0A0A0A] bg-[#F4F4F5] border border-[#0A0A0A]/15 hover:border-[#0A0A0A] flex items-center gap-2"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Home</span>
            </Link>
            <button
              type="button"
              onClick={() => saveHomeConfig(draft)}
              className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#FFFFFF] bg-[#0A0A0A] hover:bg-[#0A0A0A] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Monograph</span>
            </button>
          </>
        }
      />

      <div className="space-y-8 max-w-4xl">
        <FormSection
          title="Hero Configuration"
          description="Display headline, discipline subtitle, primary CTA, and principal portrait plate."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#525252] mb-1.5">
                Main Headline Title
              </label>
              <input
                type="text"
                value={draft.heroTitle}
                onChange={(e) => setDraft({ ...draft, heroTitle: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#525252] mb-1.5">
                Subtitle Tagline
              </label>
              <input
                type="text"
                value={draft.heroSubtitle}
                onChange={(e) => setDraft({ ...draft, heroSubtitle: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#525252] mb-1.5">
                Primary CTA Label
              </label>
              <input
                type="text"
                value={draft.ctaLabel}
                onChange={(e) => setDraft({ ...draft, ctaLabel: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#525252] mb-1.5">
                Principal Hero Plate
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  disabled
                  value={heroAsset.filename}
                  className="w-full p-3 min-h-[44px] bg-[#E4DDD0] border border-[#0A0A0A]/10 text-sm text-[#525252] cursor-not-allowed"
                />
                <button
                  type="button"
                  onClick={() => setActiveSelectorTarget('heroImgKey')}
                  className="px-3.5 min-h-[44px] text-[11px] tracking-[0.16em] uppercase font-medium text-[#0A0A0A] bg-[#FAFAFA] border border-[#0A0A0A]/15 hover:border-[#0A0A0A] flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Select</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-1">
            <span className="block text-[10px] tracking-[0.22em] uppercase text-[#525252] mb-2">
              Plate Preview
            </span>
            <div className="w-28 h-36 bg-[#E2DACB] p-1.5 border border-[#0A0A0A]/12">
              <img src={heroAsset.src} alt={heroAsset.alt} className="w-full h-full object-cover object-[center_18%]" />
            </div>
          </div>
        </FormSection>

        <FormSection
          title="Artist Introduction & Quote"
          description="Editorial statement and studio portrait plate."
        >
          <div>
            <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#525252] mb-1.5">
              Featured Artist Statement
            </label>
            <textarea
              rows={3}
              value={draft.introQuote}
              onChange={(e) => setDraft({ ...draft, introQuote: e.target.value })}
              className="w-full p-3 bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
            />
          </div>

          <div className="flex items-center gap-4 pt-1">
            <div className="w-24 h-32 bg-[#E2DACB] p-1 border border-[#0A0A0A]/12 shrink-0">
              <img src={introAsset.src} alt={introAsset.alt} className="w-full h-full object-cover object-[center_18%]" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-medium text-[#0A0A0A] block">{introAsset.filename}</span>
              <span className="text-[11px] text-[#525252] uppercase tracking-wider block">
                {introAsset.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveSelectorTarget('introImgKey')}
                className="px-3.5 py-2 text-[11px] tracking-[0.16em] uppercase font-medium text-[#0A0A0A] bg-[#FAFAFA] border border-[#0A0A0A]/15 hover:border-[#0A0A0A] cursor-pointer"
              >
                Replace Portrait
              </button>
            </div>
          </div>
        </FormSection>

        <FormSection
          title="Theatre, Screening Room & Contact Plates"
          description="Distinct archival plates assigned across secondary homepage bands."
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { key: 'theatreImgKey' as const, label: 'Theatre Stage Plate', asset: theatreAsset },
              { key: 'showreelImgKey' as const, label: 'Screening Room Cover', asset: showreelAsset },
              { key: 'contactImgKey' as const, label: 'Contact Medallion', asset: contactAsset },
            ].map((slot) => (
              <div key={slot.key} className="space-y-2.5 bg-[#FFFFFF] p-3 border border-[#0A0A0A]/10">
                <span className="block text-[10px] tracking-[0.2em] uppercase text-[#525252]">
                  {slot.label}
                </span>
                <div className="h-32 bg-[#E2DACB] overflow-hidden border border-[#0A0A0A]/10">
                  <img
                    src={slot.asset.src}
                    alt={slot.asset.alt}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSelectorTarget(slot.key)}
                  className="w-full py-2 text-[10px] tracking-[0.18em] uppercase font-medium text-[#0A0A0A] bg-[#FAFAFA] border border-[#0A0A0A]/15 hover:border-[#0A0A0A] cursor-pointer"
                >
                  Change Plate
                </button>
              </div>
            ))}
          </div>
        </FormSection>

        <FormSection
          title="Homepage Sections Visibility"
          description="Toggle individual monograph bands on or off."
        >
          <div className="space-y-2.5">
            {Object.entries(draft.visibleSections).map(([sec, enabled]) => (
              <div
                key={sec}
                className="flex items-center justify-between p-3.5 bg-[#FFFFFF] border border-[#0A0A0A]/10"
              >
                <span className="text-xs font-medium text-[#0A0A0A]">{sec}</span>
                <button
                  type="button"
                  onClick={() => toggleSection(sec)}
                  className={`px-3 py-1 text-[10px] tracking-[0.18em] uppercase font-medium border transition-colors cursor-pointer ${
                    enabled
                      ? 'bg-emerald-950/10 text-emerald-800 border-emerald-700/25'
                      : 'bg-[#F4F4F5] text-[#525252] border-[#0A0A0A]/15'
                  }`}
                >
                  {enabled ? 'Visible' : 'Hidden'}
                </button>
              </div>
            ))}
          </div>
        </FormSection>
      </div>

      {/* Media Selector Modal */}
      {activeSelectorTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/60 backdrop-blur-xs">
          <div className="bg-[#FFFFFF] border border-[#0A0A0A]/15 shadow-2xl max-w-3xl w-full p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto font-sans">
            <div className="flex items-center justify-between border-b border-[#0A0A0A]/10 pb-3">
              <div>
                <h3 className="text-xl font-serif text-[#0A0A0A]">Select Archival Plate</h3>
                <p className="text-xs text-[#525252]">
                  Choose a photograph from the verified WebP registry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSelectorTarget(null)}
                className="text-[#525252] hover:text-[#0A0A0A] p-1.5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 py-2">
              {Object.values(IMAGE_REGISTRY).map((asset) => (
                <button
                  type="button"
                  key={asset.imageId}
                  onClick={() => {
                    setDraft((prev) => ({
                      ...prev,
                      [activeSelectorTarget]: asset.imageId,
                    }));
                    setActiveSelectorTarget(null);
                  }}
                  className="group text-left bg-[#F4F4F5] border border-[#0A0A0A]/12 p-2 hover:border-[#0A0A0A] transition-all cursor-pointer"
                >
                  <div className="aspect-[3/4] bg-[#E2DACB] overflow-hidden">
                    <img
                      src={asset.src}
                      alt={asset.alt}
                      className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="pt-2 text-xs">
                    <span className="font-medium text-[#0A0A0A] block truncate">
                      {asset.project || asset.filename}
                    </span>
                    <span className="text-[10px] text-[#525252] uppercase tracking-wider">
                      {asset.category} · {asset.orientation}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
