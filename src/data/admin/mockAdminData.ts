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
import {
  ALL_GLAMOUR_PHOTOS,
  JAYAMAYA_PHOTOS,
  LONG_TIME_NO_SEE_PHOTOS,
  PRATYANCHA_PHOTOS,
  AAYOJANA_PHOTOS,
  EK_BOLI_PHOTOS,
  YELLOW_COMEDY_PHOTOS,
  STREET_PLAY_PHOTOS,
  CERTIFICATE_PHOTOS,
  WORKSHOP_PHOTOS,
  BADAR_KO_JUTTI_PHOTOS,
  CLASSICAL_DANCE_PHOTOS,
  MANCHINTE_PHIRANTE_PHOTOS,
  LAU_AAYO_TAJA_KHABAR_PHOTOS,
  TYAAG_BTS_PHOTOS,
  PHOTO_SHOOT_PHOTOS,
  THE_MAZE_PHOTOS,
  SAKAS_PREMIER_PHOTOS,
  AICHO_PAICHO_BTS_PHOTOS,
} from '../folderPhotos';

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
  instagramUrl: 'https://www.instagram.com/rashmi_uprety/?utm_source=ig_web_button_share_sheet',
  facebookUrl: 'https://www.facebook.com/share/1ENr9xz5xx/',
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

function mapPhotosToCollection(
  prefix: string,
  srcs: string[],
  label: string,
  orientation: 'portrait' | 'landscape' = 'landscape'
) {
  return srcs.map((src, idx) => ({
    id: `${prefix}-${idx + 1}`,
    src,
    caption: `${label} — Moment ${idx + 1}`,
    orientation,
    addedAt: '2026-12-08',
  }));
}

export const MOCK_GALLERY_COLLECTIONS: GalleryCollection[] = [
  {
    id: 'col-jayamaya',
    topic: 'जयमाया आफू मात्रै लिखापानी आइपुगी',
    tag: 'Theatre Production',
    description:
      'Moments from my lead performance as Jayamaya at Kadam Theatre, Damak (2080 B.S.).',
    year: '2080 B.S.',
    status: 'Published',
    photos: [
      {
        id: 'cp-jayamaya-rehearsal',
        src: IMAGE_REGISTRY['prod-jayamaya'].src,
        caption: 'जयमाया आफू मात्रै लिखापानी आइपुगी — Script rehearsal at Kadam Theatre',
        orientation: 'landscape',
        addedAt: '2026-12-08',
      },
      ...mapPhotosToCollection('cp-jayamaya', JAYAMAYA_PHOTOS, 'जयमाया आफू मात्रै लिखापानी आइपुगी', 'landscape'),
    ],
  },
  {
    id: 'col-long-time-no-see',
    topic: 'Long Time No See',
    tag: 'Theatre Production',
    description:
      'Stage frames and moments from Long Time No See, directed by Deepak Kharel at Kadam Theatre.',
    year: '2080 B.S.',
    status: 'Published',
    photos: [
      {
        id: 'cp-ltns-stage',
        src: IMAGE_REGISTRY['prod-long-time-stage'].src,
        caption: 'Long Time No See — Stage performance',
        orientation: 'landscape',
        addedAt: '2026-12-08',
      },
      ...mapPhotosToCollection('cp-ltns', LONG_TIME_NO_SEE_PHOTOS, 'Long Time No See', 'landscape'),
    ],
  },
  {
    id: 'col-pratyancha',
    topic: 'प्रत्याञ्चा : एकादेशको कथा',
    tag: 'Theatre Production',
    description:
      'Performing as सेनापति (Senapati) in प्रत्याञ्चा, directed by Sumitra Pehim at Kadam Theatre.',
    year: '2081 B.S.',
    status: 'Published',
    photos: mapPhotosToCollection('cp-pratyancha', PRATYANCHA_PHOTOS, 'प्रत्याञ्चा — सेनापति', 'landscape'),
  },
  {
    id: 'col-aayojana-160',
    topic: 'आयोजना नम्बर १६० : अन्डर कन्स्ट्रक्सन',
    tag: 'Comedy / Satire',
    description:
      'Behind-the-scenes and stage stills from आयोजना नम्बर १६० (Nepali adaptation of Taj Mahal Ka Tender).',
    year: '2082 B.S.',
    status: 'Published',
    photos: [
      {
        id: 'cp-aayojana-road',
        src: IMAGE_REGISTRY['prod-aayojana-160'].src,
        caption: 'आयोजना नम्बर १६० — Ensemble still',
        orientation: 'landscape',
        addedAt: '2026-12-08',
      },
      ...mapPhotosToCollection('cp-aayojana', AAYOJANA_PHOTOS, 'आयोजना नम्बर १६०', 'landscape'),
    ],
  },
  {
    id: 'col-ek-boli',
    topic: 'एक बोली एक दाम',
    tag: 'Folk Theatre',
    description:
      'Stage photographs from एक बोली एक दाम at Kadam Theatre, Damak.',
    year: '2083 B.S.',
    status: 'Published',
    photos: mapPhotosToCollection('cp-ekboli', EK_BOLI_PHOTOS, 'एक बोली एक दाम', 'landscape'),
  },
  {
    id: 'col-yellow-comedy',
    topic: 'Yellow Comedy',
    tag: 'Solo Performance',
    description:
      'Solo storytelling workshop and performance led by Ghimire Yubaraj at Kadam Theatre.',
    year: 'Kadam Theatre',
    status: 'Published',
    photos: [
      {
        id: 'cp-yc-stage',
        src: IMAGE_REGISTRY['prod-yellow-comedy-stage'].src,
        caption: 'Yellow Comedy — Solo performance on stage',
        orientation: 'landscape',
        addedAt: '2026-12-08',
      },
      ...mapPhotosToCollection('cp-yc', YELLOW_COMEDY_PHOTOS, 'Yellow Comedy', 'landscape'),
    ],
  },
  {
    id: 'col-street-play',
    topic: 'सडक नाटक (Street Play)',
    tag: 'Street Theatre',
    description:
      'Disability awareness and community street theatre performances under Karuna Foundation.',
    year: 'Community Tour',
    status: 'Published',
    photos: [
      {
        id: 'cp-street-white',
        src: IMAGE_REGISTRY['street-ensemble-white'].src,
        caption: 'सडक नाटक — Ensemble performance',
        orientation: 'landscape',
        addedAt: '2026-12-08',
      },
      ...mapPhotosToCollection('cp-street', STREET_PLAY_PHOTOS, 'सडक नाटक', 'landscape'),
    ],
  },
  {
    id: 'col-glamour-portraits',
    topic: 'Portraits & Glamour',
    tag: 'Portraits',
    description:
      'Editorial, studio, and natural-light portraits.',
    year: '2025–2026',
    status: 'Published',
    photos: [
      {
        id: 'cp-main',
        src: IMAGE_REGISTRY['main-photo'].src,
        caption: 'Principal portrait',
        orientation: 'portrait',
        addedAt: '2026-12-08',
      },
      {
        id: 'cp-editorial',
        src: IMAGE_REGISTRY['portrait-editorial'].src,
        caption: 'Studio portrait',
        orientation: 'portrait',
        addedAt: '2026-12-08',
      },
      ...mapPhotosToCollection('cp-glamour', ALL_GLAMOUR_PHOTOS, 'Portrait & Glamour', 'portrait'),
    ],
  },
  {
    id: 'col-badar-ko-jutti',
    topic: 'बादरको जुक्ति',
    tag: 'Street Play',
    description:
      'Open-air street play (सडक नाटक) performance moments from बादरको जुक्ति.',
    year: 'Street Play',
    status: 'Published',
    photos: mapPhotosToCollection('cp-badar', BADAR_KO_JUTTI_PHOTOS, 'बादरको जुक्ति', 'landscape'),
  },
  {
    id: 'col-manchinte-phirante',
    topic: 'मनचिन्ते फिरन्ते',
    tag: 'Theatre Production',
    description:
      'Stage performance moments from मनचिन्ते फिरन्ते.',
    year: 'Stage Play',
    status: 'Published',
    photos: mapPhotosToCollection('cp-manchinte', MANCHINTE_PHIRANTE_PHOTOS, 'मनचिन्ते फिरन्ते', 'landscape'),
  },
  {
    id: 'col-lau-aayo',
    topic: 'लौ आयो ताजा खबर',
    tag: 'Theatre Production',
    description:
      'Stage photographs from लौ आयो ताजा खबर.',
    year: 'Stage Play',
    status: 'Published',
    photos: mapPhotosToCollection('cp-lauaayo', LAU_AAYO_TAJA_KHABAR_PHOTOS, 'लौ आयो ताजा खबर', 'landscape'),
  },
  {
    id: 'col-classical-dance',
    topic: 'Classical Dance',
    tag: 'Dance & Workshop',
    description:
      'Classical dance training and stage expression.',
    year: 'Workshop',
    status: 'Published',
    photos: mapPhotosToCollection('cp-classical', CLASSICAL_DANCE_PHOTOS, 'Classical Dance', 'portrait'),
  },
  {
    id: 'col-aicho-paicho-bts',
    topic: 'BTS from the Movie "Aicho Paicho"',
    tag: 'Film BTS',
    description: 'Behind-the-scenes photographs from the feature film Aicho Paicho.',
    year: 'Cinema',
    status: 'Published',
    photos: mapPhotosToCollection('cp-aicho', AICHO_PAICHO_BTS_PHOTOS, 'Aicho Paicho — Movie BTS', 'landscape'),
  },
  {
    id: 'col-tyaag-bts',
    topic: 'BTS from the Musical Film "TYAAG"',
    tag: 'Musical Film BTS',
    description: 'Behind-the-scenes photographs from the musical film TYAAG.',
    year: 'Screen Work',
    status: 'Published',
    photos: mapPhotosToCollection('cp-tyaag', TYAAG_BTS_PHOTOS, 'TYAAG — Musical Film BTS', 'landscape'),
  },
  {
    id: 'col-sakas-premier',
    topic: 'Premiere of Short Film "Sakas"',
    tag: 'Short Film',
    description: 'Premiere moments from the short film Sakas.',
    year: 'Short Film',
    status: 'Published',
    photos: mapPhotosToCollection('cp-sakas', SAKAS_PREMIER_PHOTOS, 'Sakas — Premiere', 'landscape'),
  },
  {
    id: 'col-the-maze',
    topic: 'The Maze — Street Play',
    tag: 'Street Play',
    description: 'Outdoor street theatre performance from The Maze.',
    year: 'Street Play',
    status: 'Published',
    photos: mapPhotosToCollection('cp-maze', THE_MAZE_PHOTOS, 'The Maze — Street Play', 'landscape'),
  },
  {
    id: 'col-photo-shoot',
    topic: 'Photo Shoot',
    tag: 'Portraits',
    description: 'Portrait and editorial photo shoot frames.',
    year: 'Portfolio',
    status: 'Published',
    photos: mapPhotosToCollection('cp-photoshoot', PHOTO_SHOOT_PHOTOS, 'Photo Shoot', 'portrait'),
  },
  {
    id: 'col-workshops',
    topic: 'Workshops & Filmmaking',
    tag: 'Workshops',
    description:
      'Moments from DPL Workshop, Liberty Filmmaking Workshop, and theatre training sessions.',
    year: 'Training',
    status: 'Published',
    photos: mapPhotosToCollection('cp-workshop', WORKSHOP_PHOTOS, 'Workshop & Training', 'landscape'),
  },
  {
    id: 'col-certificates',
    topic: 'Certificates & Workshops',
    tag: 'Training',
    description:
      'Theatre workshops, classical dance training, and festival participation certificates.',
    year: 'Archive',
    status: 'Published',
    photos: mapPhotosToCollection('cp-cert', CERTIFICATE_PHOTOS, 'Certificate & Workshop', 'landscape'),
  },
];
