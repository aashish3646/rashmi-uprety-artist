import {
  AdminPageSummary,
  AdminProject,
  AdminTheatreProduction,
  AdminMediaAsset,
  AdminInquiry,
  AdminSiteSettings,
  GalleryCollection,
} from '../../types/admin';
import {
  IMAGE_REGISTRY,
  INITIAL_PRODUCTIONS,
  DEFAULT_ARTIST_PROFILE,
} from '../contentData';

export const MOCK_ADMIN_STATS = {
  publishedWorks: INITIAL_PRODUCTIONS.length,
  mediaAssets: Object.keys(IMAGE_REGISTRY).length,
  drafts: 0,
  inquiries: 3,
};

export const MOCK_PAGES: AdminPageSummary[] = [
  { id: 'p1', title: 'Home', path: '/', status: 'Published', lastUpdated: '2026-12-07', sectionsCount: 5 },
  { id: 'p2', title: 'About', path: '/about', status: 'Published', lastUpdated: '2026-12-07', sectionsCount: 4 },
  { id: 'p3', title: 'Work', path: '/work', status: 'Published', lastUpdated: '2026-12-07', sectionsCount: 7 },
  { id: 'p4', title: 'Gallery', path: '/gallery', status: 'Published', lastUpdated: '2026-12-07', sectionsCount: 2 },
  { id: 'p5', title: 'Showreel', path: '/showreel', status: 'Published', lastUpdated: '2026-12-07', sectionsCount: 2 },
  { id: 'p6', title: 'Contact', path: '/contact', status: 'Published', lastUpdated: '2026-12-07', sectionsCount: 2 },
];

export const MOCK_PROJECTS: AdminProject[] = [
  {
    id: 'proj-saras',
    title: 'Saras',
    category: 'Film',
    role: 'Principal Cast',
    year: '2022',
    description:
      'Independent narrative shoot filmed on location with director Dugan Bridges and DoP Nicolas Wilbert.',
    featuredImage: IMAGE_REGISTRY['gallery-dsc7111'].src,
    galleryImages: [IMAGE_REGISTRY['gallery-dsc7111'].src, IMAGE_REGISTRY['gallery-dsc7418'].src],
    status: 'Published',
    lastUpdated: '2026-12-07',
    isMockData: false,
  },
];

export const MOCK_THEATRE_PRODUCTIONS: AdminTheatreProduction[] = INITIAL_PRODUCTIONS;

export const MOCK_MEDIA_ASSETS: AdminMediaAsset[] = Object.values(IMAGE_REGISTRY).map((img) => ({
  id: img.imageId,
  filename: img.filename,
  src: img.src,
  type: 'image',
  dimensions: img.dimensions,
  size: img.size,
  altText: img.alt,
  category: img.category,
  usage: img.usage,
  featured: img.featured,
  project: img.project,
  year: img.year,
  orientation: img.orientation,
  isFeatured: img.featured,
  imageId: img.imageId,
  alt: img.alt,
  createdAt: '2026-12-07',
}));

export const MOCK_INQUIRIES: AdminInquiry[] = [
  {
    id: 'inq-101',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@kathmandustudios.com',
    subject: 'Feature Film / Screen',
    message:
      'We are casting for an upcoming independent feature film shooting in spring and would love to send the script directly.',
    date: '2026-12-02 14:32',
    status: 'New',
    isMockData: false,
  },
  {
    id: 'inq-102',
    name: 'Siddharth Thapa',
    email: 'siddharth@theatrefest.org',
    subject: 'Theatre / Stage Production',
    message:
      'Inviting Rashmi Uprety for a principal stage role following her acclaimed performance in Jayamaya.',
    date: '2026-11-30 11:15',
    status: 'New',
    isMockData: false,
  },
];

export const MOCK_SITE_SETTINGS: AdminSiteSettings = {
  siteName: 'Rashmi Uprety — Actor & Theatre Artist',
  tagline: 'Actor / Theatre Artist · Nepal',
  contactEmail: DEFAULT_ARTIST_PROFILE.email,
  contactPhone: DEFAULT_ARTIST_PROFILE.contact,
  instagramUrl: 'https://instagram.com/rashmiuprety',
  facebookUrl: 'https://facebook.com/rashmiuprety',
  youtubeUrl: 'https://youtu.be/IzliWJkELqU',
  tiktokUrl: 'https://tiktok.com/@rashmiuprety',
  metaTitle: 'Rashmi Uprety — Actor & Theatre Artist',
  metaDescription:
    'Official portfolio of Rashmi Uprety — Contemporary Nepali Actor & Theatre Artist featuring stage productions, gallery, and video showcase.',
  ogImage: IMAGE_REGISTRY['main-photo'].src,
};

export const MOCK_RECENT_ACTIVITY = [
  {
    id: 'act-1',
    text: 'Verified and matched production photographs for Yellow Comedy, Long Time No See, Jayamaya, and Aayojana Number 160',
    time: 'Today',
    user: 'Studio CMS',
  },
  {
    id: 'act-2',
    text: 'Added Malami festival production entry and 7-production archive',
    time: 'Today',
    user: 'Studio CMS',
  },
  {
    id: 'act-3',
    text: 'Configured YouTube & TikTok embedded video player in Showreel',
    time: 'Today',
    user: 'Studio CMS',
  },
];

export const MOCK_GALLERY_COLLECTIONS: GalleryCollection[] = [
  {
    id: 'col-stage-verified',
    topic: 'Kadam Theatre Stage Productions',
    tag: 'Stage Productions',
    description:
      'Verified production photographs and official posters from Jayamaya, Long Time No See, Yellow Comedy, and Aayojana Number 160.',
    year: '2080–2082 B.S.',
    status: 'Published',
    photos: [
      {
        id: 'cp-jayamaya',
        src: IMAGE_REGISTRY['prod-jayamaya'].src,
        caption: 'Jayamaya Aafu Matra Likhapani Aaipugi — Script rehearsal (black T-shirt)',
        orientation: 'landscape',
        addedAt: '2026-12-07',
      },
      {
        id: 'cp-longtime',
        src: IMAGE_REGISTRY['prod-long-time-stage'].src,
        caption: 'Long Time No See — Stage performance (orange dress)',
        orientation: 'landscape',
        addedAt: '2026-12-07',
      },
      {
        id: 'cp-yellow',
        src: IMAGE_REGISTRY['prod-yellow-comedy-stage'].src,
        caption: 'Yellow Comedy (Pitt Hasya) — Solo performance workshop (grey T-shirt)',
        orientation: 'landscape',
        addedAt: '2026-12-07',
      },
      {
        id: 'cp-aayojana',
        src: IMAGE_REGISTRY['prod-aayojana-160'].src,
        caption: 'Aayojana Number 160: Under Construction — Road ensemble still',
        orientation: 'landscape',
        addedAt: '2026-12-07',
      },
    ],
  },
  {
    id: 'col-street-folk',
    topic: 'Street & Outdoor Theatre Moments',
    tag: 'Outdoor Theatre',
    description:
      'Energetic outdoor street theatre and folk-inspired ensemble performances.',
    year: '2025',
    status: 'Published',
    photos: [
      {
        id: 'cp-street-1',
        src: IMAGE_REGISTRY['street-ensemble-white'].src,
        caption: 'Street theatre ensemble performance in white T-shirts',
        orientation: 'landscape',
        addedAt: '2026-12-07',
      },
      {
        id: 'cp-street-2',
        src: IMAGE_REGISTRY['street-yellow-kurta-1'].src,
        caption: 'Outdoor street performance in yellow kurta',
        orientation: 'portrait',
        addedAt: '2026-12-07',
      },
      {
        id: 'cp-street-3',
        src: IMAGE_REGISTRY['street-red-kurta-2'].src,
        caption: 'Outdoor folk movement in crimson kurta',
        orientation: 'portrait',
        addedAt: '2026-12-07',
      },
    ],
  },
  {
    id: 'col-solo-portraits',
    topic: 'Solo Portraits & Studio Studies',
    tag: 'Portraits',
    description:
      'Studio and natural-light solo portraits showcasing range from grounded naturalism to editorial poise.',
    year: '2025–2026',
    status: 'Published',
    photos: [
      {
        id: 'cp-6',
        src: IMAGE_REGISTRY['main-photo'].src,
        caption: 'Principal solo portrait',
        orientation: 'portrait',
        addedAt: '2026-12-03',
      },
      {
        id: 'cp-7',
        src: IMAGE_REGISTRY['portrait-editorial'].src,
        caption: 'Studio portrait against warm walnut paneling',
        orientation: 'portrait',
        addedAt: '2026-12-03',
      },
      {
        id: 'cp-8',
        src: IMAGE_REGISTRY['film-pmb3283'].src,
        caption: 'Afternoon natural light solo frame',
        orientation: 'portrait',
        addedAt: '2026-12-03',
      },
      {
        id: 'cp-9',
        src: IMAGE_REGISTRY['gallery-j9a8103'].src,
        caption: 'Evening chandelier solo portrait',
        orientation: 'portrait',
        addedAt: '2026-12-03',
      },
    ],
  },
];
