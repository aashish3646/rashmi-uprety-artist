import { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PageHeader } from '../../components/admin/PageHeader';
import { FormSection } from '../../components/admin/FormSection';
import { useAdminData } from '../../context/AdminDataContext';
import { PressLinkItem } from '../../types/admin';
import { Plus, Trash2, ExternalLink } from 'lucide-react';

export function PressLinksPage() {
  const { productions, saveProduction, showToast } = useAdminData();
  const [selectedProdId, setSelectedProdId] = useState(productions[0]?.id ?? '');
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState<PressLinkItem['type']>('news');

  const handleAddLink = () => {
    const target = productions.find((p) => p.id === selectedProdId);
    if (!target) return;
    if (!label.trim() || !url.trim()) {
      showToast('Please enter both publication label and URL', 'danger');
      return;
    }

    try {
      new URL(url.trim());
    } catch {
      showToast('Please enter a valid URL starting with https://', 'danger');
      return;
    }

    const newItem: PressLinkItem = {
      id: `pl-${Date.now()}`,
      label: label.trim(),
      publication: label.trim(),
      url: url.trim(),
      type,
      productionId: target.id,
    };

    saveProduction({
      ...target,
      pressLinks: [...(target.pressLinks || []), newItem],
      lastUpdated: new Date().toISOString().slice(0, 10),
    });

    setLabel('');
    setUrl('');
  };

  const handleRemoveLink = (prodId: string, linkId: string) => {
    const target = productions.find((p) => p.id === prodId);
    if (!target) return;
    saveProduction({
      ...target,
      pressLinks: target.pressLinks.filter((l) => l.id !== linkId),
      lastUpdated: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <AdminLayout>
      <PageHeader
        eyebrow="EXTERNAL COVERAGE"
        title="Press & Links"
        subtitle="Manage news articles, interviews, festival features, and external video links across productions."
      />

      <div className="space-y-8 max-w-4xl">
        <FormSection
          title="Add Press or External Link"
          description="Attach verified news articles, interviews, or video links to any production."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                Production
              </label>
              <select
                value={selectedProdId}
                onChange={(e) => setSelectedProdId(e.target.value)}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              >
                {productions.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.production}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                Link Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as PressLinkItem['type'])}
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              >
                <option value="news">News Article</option>
                <option value="interview">Interview</option>
                <option value="festival">Festival Page</option>
                <option value="video">Video Link</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                Publication / Label *
              </label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. Gorkhapatra Online"
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#665E54] mb-1.5">
                URL *
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full p-3 min-h-[44px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAddLink}
              className="px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-medium bg-[#1C1917] text-[#F5F1E8] hover:bg-[#9E472A] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Press Link</span>
            </button>
          </div>
        </FormSection>

        <div className="space-y-4">
          {productions.map((prod) => (
            <div
              key={prod.id}
              className="bg-[#ECE6DA] border border-[#1C1917]/12 p-5 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-2.5">
                <h3 className="font-serif text-xl text-[#1C1917]">{prod.production}</h3>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#665E54]">
                  {prod.pressLinks?.length || 0} Links
                </span>
              </div>

              {!prod.pressLinks || prod.pressLinks.length === 0 ? (
                <p className="text-xs text-[#665E54]">No external press links attached yet.</p>
              ) : (
                <div className="space-y-2">
                  {prod.pressLinks.map((link) => (
                    <div
                      key={link.id}
                      className="flex items-center justify-between gap-3 p-3 bg-[#F5F1E8] border border-[#1C1917]/10"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-medium text-[#1C1917] block">
                          {link.label}{' '}
                          <span className="text-[10px] uppercase tracking-wider text-[#9E472A] ml-1">
                            ({link.type})
                          </span>
                        </span>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-[#665E54] hover:text-[#9E472A] truncate max-w-md"
                        >
                          <span className="truncate">{link.url}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveLink(prod.id, link.id)}
                        className="p-2 text-[#665E54] hover:text-red-700 cursor-pointer shrink-0"
                        aria-label={`Remove ${link.label}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
