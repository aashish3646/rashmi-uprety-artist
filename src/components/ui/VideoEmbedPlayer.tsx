import { useState } from 'react';
import { Play, ExternalLink, AlertCircle } from 'lucide-react';
import { AdminVideoItem } from '../../types/admin';
import { parseAndValidateVideoUrl } from '../../lib/videoEmbed';

export interface VideoEmbedPlayerProps {
  video: AdminVideoItem;
}

export function VideoEmbedPlayer({ video }: VideoEmbedPlayerProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const parsed = parseAndValidateVideoUrl(video.originalUrl);
  const isVertical = video.aspectRatio === '9:16';
  const embedSrc = parsed.valid && parsed.embedUrl ? parsed.embedUrl : '';
  const thumbSrc = video.thumbnail || parsed.thumbnail;

  const platformLabel =
    video.platform === 'youtube-shorts'
      ? 'YouTube Shorts'
      : video.platform === 'tiktok'
      ? 'TikTok'
      : 'YouTube';

  return (
    <article className="bg-[#F4F4F5] border border-[#0A0A0A]/12 p-3 sm:p-4 flex flex-col gap-4">
      <div
        className={`relative w-full overflow-hidden bg-[#171717] mx-auto ${
          isVertical ? 'max-w-[340px] aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {!isLoaded || !embedSrc || hasError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#F5F2EC]">
            {thumbSrc && !hasError && (
              <img
                src={thumbSrc}
                alt={video.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-[#111111]/30" />

            <div className="relative z-10 flex flex-col items-center gap-4 max-w-xs">
              {hasError || !embedSrc ? (
                <>
                  <AlertCircle className="w-8 h-8 text-[#D8CBB9]" />
                  <p className="text-xs text-[#D8CBB9] leading-relaxed">
                    Direct playback is restricted by {platformLabel} in this browser.
                  </p>
                  <a
                    href={video.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A0A0A] text-[#F5F2EC] text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#171717] transition-colors"
                  >
                    <span>Watch on {platformLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setIsLoaded(true)}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#D8CBB9] bg-[#171717]/80 text-[#F5F2EC] flex items-center justify-center hover:bg-[#0A0A0A] hover:border-[#0A0A0A] hover:scale-105 transition-all cursor-pointer"
                    aria-label={`Play ${video.title}`}
                  >
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 ml-1 fill-current" />
                  </button>
                  <span className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#D8CBB9]">
                    {platformLabel} · Click to Load Player
                  </span>
                </>
              )}
            </div>
          </div>
        ) : (
          <iframe
            src={embedSrc}
            title={video.title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            onError={() => setHasError(true)}
          />
        )}
      </div>

      <div className="space-y-1.5 px-1">
        <div className="flex items-center justify-between gap-2 font-sans text-[10px] tracking-[0.2em] uppercase">
          <span className="text-[#0A0A0A] font-medium">{platformLabel}</span>
          <a
            href={video.originalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#525252] hover:text-[#0A0A0A]"
          >
            <span>Open Source</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <h3 className="font-serif text-xl sm:text-2xl text-[#0A0A0A] font-light">
          {video.title}
        </h3>
        {video.description && (
          <p className="font-sans text-xs sm:text-sm text-[#525252] leading-relaxed">
            {video.description}
          </p>
        )}
      </div>
    </article>
  );
}
