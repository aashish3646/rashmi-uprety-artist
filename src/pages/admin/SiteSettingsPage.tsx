import { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FormSection } from '../../components/admin/FormSection';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { useAdminData } from '../../context/AdminDataContext';
import { Save, RotateCcw } from 'lucide-react';

export function SiteSettingsPage() {
  const { siteSettings, saveSiteSettings, resetStudioData } = useAdminData();
  const [form, setForm] = useState(siteSettings);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="SYSTEM CONFIGURATION"
        title="Site Settings"
        subtitle="Manage global branding, representation contacts, social links, and SEO defaults."
        actions={
          <>
            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#1C1917] bg-[#ECE6DA] border border-[#1C1917]/15 hover:border-red-700 hover:text-red-700 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
            <button
              type="button"
              onClick={() => saveSiteSettings(form)}
              className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#F5F1E8] bg-[#1C1917] hover:bg-[#9E472A] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Settings</span>
            </button>
          </>
        }
      />

      <div className="space-y-8 max-w-4xl">
        <FormSection title="General Identity" description="Monograph title and discipline subtitle.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Site Name
              </label>
              <input
                type="text"
                value={form.siteName}
                onChange={(e) => setForm({ ...form, siteName: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
          </div>
        </FormSection>

        <FormSection title="Representation Contacts" description="Booking desk email and direct phone.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Contact Email
              </label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Contact Phone
              </label>
              <input
                type="text"
                value={form.contactPhone}
                onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
          </div>
        </FormSection>

        <FormSection title="Social Profiles" description="External links for public channels.">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Instagram
              </label>
              <input
                type="text"
                value={form.instagramUrl}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                Facebook
              </label>
              <input
                type="text"
                value={form.facebookUrl}
                onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
                YouTube
              </label>
              <input
                type="text"
                value={form.youtubeUrl}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
          </div>
        </FormSection>

        <FormSection title="Search Metadata (SEO)" description="Default page title and search description.">
          <div>
            <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
              Meta Title
            </label>
            <input
              type="text"
              value={form.metaTitle}
              onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
              className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
            />
          </div>
          <div>
            <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#665E54] mb-1.5">
              Meta Description
            </label>
            <textarea
              rows={3}
              value={form.metaDescription}
              onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
              className="w-full p-3 bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
            />
          </div>
        </FormSection>
      </div>

      <ConfirmDialog
        isOpen={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        onConfirm={() => {
          resetStudioData();
        }}
        title="Restore Default Studio Data"
        description="This resets all local CMS edits, added projects, and inquiry status changes back to the initial production defaults."
        confirmText="Restore Defaults"
        isDanger
      />
    </AdminLayout>
  );
}
