import { AdminMediaAsset } from '../../types/admin';
import { Image as ImageIcon, Video, CheckCircle2, Star } from 'lucide-react';

export interface MediaCardProps {
  asset: AdminMediaAsset;
  isSelected?: boolean;
  onSelect?: (asset: AdminMediaAsset) => void;
}

export function MediaCard({ asset, isSelected = false, onSelect }: MediaCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect && onSelect(asset)}
      className={`group w-full text-left relative bg-[#ECE6DA] border p-2 transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'border-[#9E472A] ring-1 ring-[#9E472A] shadow-md'
          : 'border-[#1C1917]/12 hover:border-[#9E472A]/60'
      }`}
    >
      <div className="aspect-[3/4] bg-[#E2DACB] overflow-hidden relative">
        <img
          src={asset.src}
          alt={asset.altText}
          className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 flex items-center gap-1">
          {asset.isFeatured && (
            <span className="bg-[#9E472A] text-[#F5F1E8] p-1" title="Featured">
              <Star className="w-3 h-3 fill-current" />
            </span>
          )}
          <span className="bg-[#1C1917]/80 text-[#F5F1E8] p-1">
            {asset.type === 'video' ? (
              <Video className="w-3 h-3" />
            ) : (
              <ImageIcon className="w-3 h-3" />
            )}
          </span>
          {isSelected && (
            <span className="bg-[#F5F1E8] text-[#9E472A] p-0.5 rounded-full">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          )}
        </div>
      </div>

      <div className="pt-2.5 px-0.5 space-y-0.5">
        <p className="text-[11px] font-medium text-[#1C1917] font-sans truncate">
          {asset.project || asset.filename}
        </p>
        <div className="flex items-center justify-between text-[10px] tracking-wider uppercase text-[#665E54] font-sans">
          <span>{asset.category}</span>
          <span>{asset.size}</span>
        </div>
      </div>
    </button>
  );
}
