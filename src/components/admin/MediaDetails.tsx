import { useState, useEffect } from 'react';
import { AdminMediaAsset } from '../../types/admin';
import { X, Trash2, ExternalLink, Star, Check } from 'lucide-react';

export interface MediaDetailsProps {
  asset: AdminMediaAsset | null;
  onClose: () => void;
  onUpdateAlt?: (id: string, altText: string) => void;
  onToggleFeatured?: (id: string) => void;
  onRemove?: (id: string) => void;
}

export function MediaDetails({
  asset,
  onClose,
  onUpdateAlt,
  onToggleFeatured,
  onRemove,
}: MediaDetailsProps) {
  const [altDraft, setAltDraft] = useState(asset?.altText ?? '');

  useEffect(() => {
    setAltDraft(asset?.altText ?? '');
  }, [asset]);

  if (!asset) {
    return (
      <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-6 text-center text-xs text-[#665E54] font-sans">
        Select any archival plate to inspect metadata, update alt descriptions, or toggle featured status.
      </div>
    );
  }

  return (
    <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-3">
        <h3 className="text-lg font-serif text-[#1C1917]">Plate Inspector</h3>
        <button
          type="button"
          onClick={onClose}
          className="text-[#665E54] hover:text-[#1C1917] p-1 cursor-pointer"
          aria-label="Close inspector"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="aspect-[4/3] bg-[#E2DACB] overflow-hidden border border-[#1C1917]/10">
        <img src={asset.src} alt={asset.altText} className="w-full h-full object-contain" />
      </div>

      <div className="space-y-3.5 font-sans text-xs">
        <div>
          <span className="text-[#665E54] block uppercase tracking-[0.2em] text-[10px]">
            Filename
          </span>
          <span className="font-medium text-[#1C1917] break-all">{asset.filename}</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="text-[#665E54] block uppercase tracking-[0.2em] text-[10px]">
              Dimensions
            </span>
            <span className="text-[#1C1917]">{asset.dimensions}</span>
          </div>
          <div>
            <span className="text-[#665E54] block uppercase tracking-[0.2em] text-[10px]">
              File Size
            </span>
            <span className="text-[#1C1917]">{asset.size}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="text-[#665E54] block uppercase tracking-[0.2em] text-[10px]">
              Category
            </span>
            <span className="text-[#1C1917] font-medium capitalize">{asset.category}</span>
          </div>
          <div>
            <span className="text-[#665E54] block uppercase tracking-[0.2em] text-[10px]">
              Orientation
            </span>
            <span className="text-[#1C1917] capitalize">{asset.orientation}</span>
          </div>
        </div>

        <div>
          <label className="text-[#665E54] block uppercase tracking-[0.2em] text-[10px] mb-1.5">
            Alt Description
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={altDraft}
              onChange={(e) => setAltDraft(e.target.value)}
              className="flex-1 p-2.5 bg-[#FAF8F3] border border-[#1C1917]/15 text-sm sm:text-xs text-[#1C1917] focus:outline-none focus:border-[#9E472A]"
            />
            {onUpdateAlt && (
              <button
                type="button"
                onClick={() => onUpdateAlt(asset.id, altDraft)}
                className="px-3 bg-[#1C1917] text-[#F5F1E8] hover:bg-[#9E472A] transition-colors cursor-pointer"
                aria-label="Save alt description"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {onToggleFeatured && (
          <button
            type="button"
            onClick={() => onToggleFeatured(asset.id)}
            className={`w-full py-2.5 px-3 border flex items-center justify-center gap-2 text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
              asset.isFeatured
                ? 'bg-[#9E472A] text-[#F5F1E8] border-[#9E472A]'
                : 'bg-[#FAF8F3] text-[#1C1917] border-[#1C1917]/15 hover:border-[#9E472A]'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${asset.isFeatured ? 'fill-current' : ''}`} />
            <span>{asset.isFeatured ? 'Featured Plate' : 'Mark as Featured'}</span>
          </button>
        )}

        <div>
          <span className="text-[#665E54] block uppercase tracking-[0.2em] text-[10px] mb-1.5">
            Section Usage
          </span>
          <div className="flex flex-wrap gap-1.5">
            {asset.usage && asset.usage.length > 0 ? (
              asset.usage.map((u) => (
                <span
                  key={u}
                  className="px-2 py-0.5 bg-[#F5F1E8] border border-[#1C1917]/12 text-[#1C1917] text-[10px] uppercase tracking-wider"
                >
                  {u}
                </span>
              ))
            ) : (
              <span className="text-[#665E54] text-[11px]">General Archive</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#1C1917]/10">
        <a
          href={asset.src}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-[#1C1917] hover:text-[#9E472A] font-medium"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Open Original</span>
        </a>

        {onRemove && (
          <button
            type="button"
            onClick={() => onRemove(asset.id)}
            className="inline-flex items-center gap-1.5 text-xs text-red-700 hover:text-red-800 font-medium cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove</span>
          </button>
        )}
      </div>
    </div>
  );
}
