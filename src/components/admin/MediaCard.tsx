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
      className={`group w-full text-left relative bg-[#F4F4F5] border p-2 transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'border-[#0A0A0A] ring-1 ring-[#0A0A0A] shadow-md'
          : 'border-[#0A0A0A]/12 hover:border-[#0A0A0A]/60'
      }`}
    >
      <div className="aspect-[3/4] bg-[#E5E5E5] overflow-hidden relative">
        <img
          src={asset.src}
          alt={asset.altText}
          className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 flex items-center gap-1">
          {asset.isFeatured && (
            <span className="bg-[#0A0A0A] text-[#FFFFFF] p-1" title="Featured">
              <Star className="w-3 h-3 fill-current" />
            </span>
          )}
          <span className="bg-[#0A0A0A]/80 text-[#FFFFFF] p-1">
            {asset.type === 'video' ? (
              <Video className="w-3 h-3" />
            ) : (
              <ImageIcon className="w-3 h-3" />
            )}
          </span>
          {isSelected && (
            <span className="bg-[#FFFFFF] text-[#0A0A0A] p-0.5 rounded-full">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          )}
        </div>
      </div>

      <div className="pt-2.5 px-0.5 space-y-0.5">
        <p className="text-[11px] font-medium text-[#0A0A0A] font-sans truncate">
          {asset.project || asset.filename}
        </p>
        <div className="flex items-center justify-between text-[10px] tracking-wider uppercase text-[#525252] font-sans">
          <span>{asset.category}</span>
          <span>{asset.size}</span>
        </div>
      </div>
    </button>
  );
}
