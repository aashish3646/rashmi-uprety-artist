import { VideoPlatform } from '../types/admin';

export interface ParsedVideoUrl {
  valid: boolean;
  platform?: VideoPlatform;
  videoId?: string;
  embedUrl?: string;
  aspectRatio?: '16:9' | '9:16';
  thumbnail?: string;
  error?: string;
}

const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtu.be',
]);

const ALLOWED_TIKTOK_HOSTS = new Set([
  'tiktok.com',
  'www.tiktok.com',
  'm.tiktok.com',
]);

export function parseAndValidateVideoUrl(rawUrl: string): ParsedVideoUrl {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please paste a YouTube or TikTok URL.' };
  }

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return { valid: false, error: 'Invalid URL format. Include https://.' };
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    return { valid: false, error: 'Only HTTP/HTTPS video URLs are supported.' };
  }

  const host = url.hostname.toLowerCase();

  // YouTube & YouTube Shorts
  if (ALLOWED_YOUTUBE_HOSTS.has(host)) {
    let videoId = '';
    let isShorts = false;

    if (host.includes('youtu.be')) {
      videoId = url.pathname.replace(/^\/+/, '').split('/')[0] ?? '';
    } else if (url.pathname.startsWith('/shorts/')) {
      isShorts = true;
      videoId = url.pathname.replace('/shorts/', '').split('/')[0] ?? '';
    } else if (url.pathname.startsWith('/embed/')) {
      videoId = url.pathname.replace('/embed/', '').split('/')[0] ?? '';
    } else {
      videoId = url.searchParams.get('v') ?? '';
    }

    if (!videoId || !/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) {
      return { valid: false, error: 'Could not extract a valid YouTube video ID.' };
    }

    return {
      valid: true,
      platform: isShorts ? 'youtube-shorts' : 'youtube',
      videoId,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
      aspectRatio: isShorts ? '9:16' : '16:9',
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  }

  // TikTok
  if (ALLOWED_TIKTOK_HOSTS.has(host)) {
    const match = url.pathname.match(/\/video\/(\d+)/);
    const videoId = match?.[1] ?? '';

    if (!videoId) {
      return {
        valid: false,
        error: 'Please use a full TikTok video URL (e.g. https://www.tiktok.com/@user/video/123456).',
      };
    }

    return {
      valid: true,
      platform: 'tiktok',
      videoId,
      embedUrl: `https://www.tiktok.com/embed/v2/${videoId}`,
      aspectRatio: '9:16',
    };
  }

  return {
    valid: false,
    error: 'Only official YouTube, YouTube Shorts, and TikTok URLs are permitted.',
  };
}
