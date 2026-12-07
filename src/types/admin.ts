// TypeScript definitions for Admin CMS Data & Centralized Image Metadata

export type ContentStatus = 'Published' | 'Draft' | 'Archived';
export type InquiryStatus = 'New' | 'Read' | 'Archived';

export type ImageCategory =
  | 'portrait'
  | 'editorial'
  | 'theatre'
  | 'work'
  | 'behind-the-scenes'
  | 'showreel'
  | 'gallery';

export type ImageUsage =
  | 'hero'
  | 'about'
  | 'work'
  | 'theatre'
  | 'showreel'
  | 'contact'
  | 'gallery';

export interface ImageMetadata {
  imageId: string;
  id: string;
  filename: string;
  src: string;
  alt: string;
  altText: string;
  category: ImageCategory;
  usage: ImageUsage[];
  featured: boolean;
  isFeatured: boolean;
  project?: string;
  year?: string;
  orientation: 'portrait' | 'landscape' | 'square';
  dimensions: string;
  size: string;
}

export interface AdminPageSummary {
  id: string;
  title: string;
  path: string;
  status: ContentStatus;
  lastUpdated: string;
  sectionsCount: number;
}

export interface PressLinkItem {
  id: string;
  label: string;
  publication?: string;
  url: string;
  type: 'news' | 'video' | 'interview' | 'festival';
  productionId?: string;
}

export type ProductionCategory =
  | 'Theatre Productions'
  | 'Solo Performances'
  | 'Comedy / Satire'
  | 'Folk Theatre'
  | 'Other Performances';

export interface AdminTheatreProduction {
  id: string;
  slug: string;
  production: string;
  subtitle?: string;
  category: ProductionCategory;
  character: string;
  director: string;
  writer?: string;
  adaptation?: string;
  company: string;
  venue: string;
  year: string;
  featuredImage?: string;
  galleryImages: string[];
  videoUrl?: string;
  pressLinks: PressLinkItem[];
  description: string;
  featured: boolean;
  sortOrder: number;
  status: ContentStatus;
  lastUpdated: string;
  isMockData: boolean;
}

export interface AdminProject {
  id: string;
  title: string;
  category: 'Film' | 'Short Film' | 'Drama' | 'Commercial';
  role: string;
  year: string;
  description: string;
  featuredImage: string;
  galleryImages: string[];
  externalLink?: string;
  status: ContentStatus;
  lastUpdated: string;
  isMockData: boolean;
}

export type VideoPlatform = 'youtube' | 'youtube-shorts' | 'tiktok';

export interface AdminVideoItem {
  id: string;
  title: string;
  description: string;
  platform: VideoPlatform;
  originalUrl: string;
  embedUrl: string;
  videoId: string;
  thumbnail?: string;
  aspectRatio: '16:9' | '9:16';
  relatedProductionId?: string;
  category: string;
  featured: boolean;
  status: ContentStatus;
  sortOrder: number;
  createdAt: string;
}

export interface AdminMediaAsset extends ImageMetadata {
  type: 'image' | 'video';
  createdAt: string;
}

export interface AdminInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: InquiryStatus;
  isMockData: boolean;
}

export interface AdminSiteSettings {
  siteName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
}

export interface ArtistProfileData {
  name: string;
  profession: string;
  greeting: string;
  introParagraphs: string[];
  fullBiography: string;
  theatreJourney: string;
  interests: string;
  height: string;
  weight: string;
  complexion: string;
  location: string;
  contact: string;
  email: string;
  profileImage: string;
}

export interface CollectionPhoto {
  id: string;
  src: string;
  caption: string;
  orientation: 'portrait' | 'landscape' | 'square';
  addedAt: string;
}

export interface GalleryCollection {
  id: string;
  topic: string;
  tag: string;
  description: string;
  year: string;
  status: ContentStatus;
  photos: CollectionPhoto[];
}
