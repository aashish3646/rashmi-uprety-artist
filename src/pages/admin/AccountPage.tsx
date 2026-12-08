import { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FormSection } from '../../components/admin/FormSection';
import { useAdminData } from '../../context/AdminDataContext';
import { useAuth } from '../../context/AuthContext';
import { Save, UserCheck, ShieldCheck, LogOut } from 'lucide-react';

export function AccountPage() {
  const { accountProfile, saveAccountProfile } = useAdminData();
  const { logout } = useAuth();
  const [form, setForm] = useState(accountProfile);

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="STUDIO ACCESS"
        title="Administrator Profile"
        subtitle="Manage studio profile details and active authentication session."
        actions={
          <button
            type="button"
            onClick={() => saveAccountProfile(form)}
            className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-[#FFFFFF] bg-[#0A0A0A] hover:bg-[#0A0A0A] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Profile</span>
          </button>
        }
      />

      <div className="space-y-8 max-w-4xl">
        <FormSection title="Studio Identity" description="Display details shown in the Studio CMS header.">
          <div className="flex items-center gap-4 pb-2">
            <div className="w-14 h-14 bg-[#0A0A0A] text-[#E5E5E5] flex items-center justify-center">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-xl text-[#0A0A0A] block">{form.name}</span>
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#525252]">
                {form.role}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#525252] mb-1.5">
                Display Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#525252] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase font-medium text-[#525252] mb-1.5">
                Role Title
              </label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full p-3 min-h-[44px] bg-[#FAFAFA] border border-[#0A0A0A]/15 text-base sm:text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
          </div>
        </FormSection>

        <FormSection title="Session Security" description="Active 8-hour SHA-256 authenticated studio session.">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#FFFFFF] border border-[#0A0A0A]/10">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs">
                <span className="font-medium text-[#0A0A0A] block">
                  Authenticated Studio Session Active
                </span>
                <p className="text-[#525252]">
                  Passcode verification uses Web Crypto SHA-256 hashing with automatic 8-hour expiration.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={logout}
              className="px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium text-red-700 bg-[#FAFAFA] border border-red-700/25 hover:bg-red-700 hover:text-white transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>End Session</span>
            </button>
          </div>
        </FormSection>
      </div>
    </AdminLayout>
  );
}
