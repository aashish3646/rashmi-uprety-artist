import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  AdminPageSummary,
  AdminProject,
  AdminTheatreProduction,
  AdminMediaAsset,
  AdminInquiry,
  AdminSiteSettings,
  AdminVideoItem,
  ArtistProfileData,
  ContentStatus,
  InquiryStatus,
  ImageCategory,
  GalleryCollection,
  CollectionPhoto,
} from '../types/admin';
import {
  MOCK_PAGES,
  MOCK_PROJECTS,
  MOCK_THEATRE_PRODUCTIONS,
  MOCK_MEDIA_ASSETS,
  MOCK_INQUIRIES,
  MOCK_SITE_SETTINGS,
  MOCK_RECENT_ACTIVITY,
  MOCK_GALLERY_COLLECTIONS,
} from '../data/admin/mockAdminData';
import {
  DEFAULT_ARTIST_PROFILE,
  INITIAL_VIDEOS,
} from '../data/contentData';

export interface HomePageConfig {
  heroTitle: string;
  heroSubtitle: string;
  ctaLabel: string;
  introQuote: string;
  heroImgKey: string;
  introImgKey: string;
  theatreImgKey: string;
  showreelImgKey: string;
  contactImgKey: string;
  visibleSections: Record<string, boolean>;
}

export interface AccountProfile {
  name: string;
  email: string;
  role: string;
}

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
  user: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'danger';
}

interface AdminDataContextType {
  pages: AdminPageSummary[];
  projects: AdminProject[];
  productions: AdminTheatreProduction[];
  videos: AdminVideoItem[];
  mediaAssets: AdminMediaAsset[];
  galleryCollections: GalleryCollection[];
  inquiries: AdminInquiry[];
  siteSettings: AdminSiteSettings;
  artistProfile: ArtistProfileData;
  homeConfig: HomePageConfig;
  aboutBio: string;
  accountProfile: AccountProfile;
  activities: ActivityItem[];
  toasts: ToastItem[];
  showToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  togglePageStatus: (pageId: string) => void;
  saveProject: (project: AdminProject) => void;
  deleteProject: (projectId: string) => void;
  saveProduction: (prod: AdminTheatreProduction) => void;
  deleteProduction: (prodId: string) => void;
  toggleProductionStatus: (prodId: string) => void;
  toggleProductionFeatured: (prodId: string) => void;
  moveProduction: (prodId: string, direction: -1 | 1) => void;
  saveVideo: (video: AdminVideoItem) => void;
  deleteVideo: (videoId: string) => void;
  toggleVideoStatus: (videoId: string) => void;
  toggleVideoFeatured: (videoId: string) => void;
  updateMediaAlt: (assetId: string, altText: string) => void;
  toggleMediaFeatured: (assetId: string) => void;
  deleteMediaAsset: (assetId: string) => void;
  reorderMediaInCategory: (category: ImageCategory, fromIdx: number, toIdx: number) => void;
  createCollection: (payload: { topic: string; tag: string; description: string; year: string }) => GalleryCollection;
  updateCollection: (collection: GalleryCollection) => void;
  deleteCollection: (collectionId: string) => void;
  addPhotosToCollection: (collectionId: string, photos: CollectionPhoto[]) => void;
  removePhotoFromCollection: (collectionId: string, photoId: string) => void;
  updateCollectionPhotoCaption: (collectionId: string, photoId: string, caption: string) => void;
  movePhotoInCollection: (collectionId: string, fromIdx: number, toIdx: number) => void;
  updateInquiryStatus: (inquiryId: string, status: InquiryStatus) => void;
  deleteInquiry: (inquiryId: string) => void;
  addPublicInquiry: (payload: { name: string; email: string; subject: string; message: string }) => void;
  saveSiteSettings: (settings: AdminSiteSettings) => void;
  saveArtistProfile: (profile: ArtistProfileData) => void;
  saveHomeConfig: (config: HomePageConfig) => void;
  saveAboutBio: (bio: string) => void;
  saveAccountProfile: (profile: AccountProfile) => void;
  resetStudioData: () => void;
}

const STORAGE_KEY = 'rashmi_studio_cms_v10';

const DEFAULT_HOME_CONFIG: HomePageConfig = {
  heroTitle: 'RASHMI UPRETY',
  heroSubtitle: 'ACTOR / THEATRE ARTIST · NEPAL',
  ctaLabel: 'EXPLORE MY WORK →',
  introQuote: DEFAULT_ARTIST_PROFILE.introParagraphs[0],
  heroImgKey: 'main-photo',
  introImgKey: 'portrait-editorial',
  theatreImgKey: 'prod-jayamaya',
  showreelImgKey: 'showreel-img9578',
  contactImgKey: 'contact-img9625',
  visibleSections: {
    'Hero Monograph': true,
    'Artist Introduction': true,
    'Selected Productions': true,
    'Featured Videos': true,
    'Photography Preview': true,
    'Contact Invitation': true,
  },
};

const DEFAULT_ACCOUNT: AccountProfile = {
  name: 'Rashmi Uprety',
  email: DEFAULT_ARTIST_PROFILE.email,
  role: 'Portfolio Administrator',
};

const AdminDataContext = createContext<AdminDataContextType | undefined>(undefined);

function loadStoredState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const stored = loadStoredState();

  const [pages, setPages] = useState<AdminPageSummary[]>(stored?.pages ?? MOCK_PAGES);
  const [projects, setProjects] = useState<AdminProject[]>(stored?.projects ?? MOCK_PROJECTS);
  const [productions, setProductions] = useState<AdminTheatreProduction[]>(
    stored?.productions ?? MOCK_THEATRE_PRODUCTIONS
  );
  const [videos, setVideos] = useState<AdminVideoItem[]>(stored?.videos ?? INITIAL_VIDEOS);
  const [mediaAssets, setMediaAssets] = useState<AdminMediaAsset[]>(
    stored?.mediaAssets ?? MOCK_MEDIA_ASSETS
  );
  const [galleryCollections, setGalleryCollections] = useState<GalleryCollection[]>(
    stored?.galleryCollections ?? MOCK_GALLERY_COLLECTIONS
  );
  const [inquiries, setInquiries] = useState<AdminInquiry[]>(stored?.inquiries ?? MOCK_INQUIRIES);
  const [siteSettings, setSiteSettings] = useState<AdminSiteSettings>(
    stored?.siteSettings ?? MOCK_SITE_SETTINGS
  );
  const [artistProfile, setArtistProfile] = useState<ArtistProfileData>(
    stored?.artistProfile ?? DEFAULT_ARTIST_PROFILE
  );
  const [homeConfig, setHomeConfig] = useState<HomePageConfig>(
    stored?.homeConfig ?? DEFAULT_HOME_CONFIG
  );
  const [aboutBio, setAboutBio] = useState<string>(
    stored?.aboutBio ?? DEFAULT_ARTIST_PROFILE.fullBiography
  );
  const [accountProfile, setAccountProfile] = useState<AccountProfile>(
    stored?.accountProfile ?? DEFAULT_ACCOUNT
  );
  const [activities, setActivities] = useState<ActivityItem[]>(
    stored?.activities ?? MOCK_RECENT_ACTIVITY
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, tone: ToastItem['tone'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          pages,
          projects,
          productions,
          videos,
          mediaAssets,
          galleryCollections,
          inquiries,
          siteSettings,
          artistProfile,
          homeConfig,
          aboutBio,
          accountProfile,
          activities,
        })
      );
    } catch {
      // Storage quota reached for large client uploads; kept in live session memory
    }
  }, [
    pages,
    projects,
    productions,
    videos,
    mediaAssets,
    galleryCollections,
    inquiries,
    siteSettings,
    artistProfile,
    homeConfig,
    aboutBio,
    accountProfile,
    activities,
  ]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const logActivity = useCallback((text: string, user = 'Admin') => {
    setActivities((prev) => [
      { id: `act-${Date.now()}`, text, time: 'Just now', user },
      ...prev.slice(0, 11),
    ]);
  }, []);

  const togglePageStatus = (pageId: string) => {
    setPages((prev) =>
      prev.map((p) => {
        if (p.id !== pageId) return p;
        const nextStatus: ContentStatus = p.status === 'Published' ? 'Draft' : 'Published';
        logActivity(`Set ${p.title} Page to ${nextStatus}`);
        showToast(`${p.title} Page marked as ${nextStatus}`, 'info');
        return {
          ...p,
          status: nextStatus,
          lastUpdated: new Date().toISOString().slice(0, 10),
        };
      })
    );
  };

  const saveProject = (project: AdminProject) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === project.id);
      if (exists) {
        logActivity(`Updated project "${project.title}"`);
        return prev.map((p) => (p.id === project.id ? project : p));
      }
      logActivity(`Created project "${project.title}"`);
      return [project, ...prev];
    });
    showToast(`Saved project "${project.title}"`);
  };

  const deleteProject = (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    if (target) logActivity(`Removed project "${target.title}"`);
    showToast('Project removed from archive', 'info');
  };

  const saveProduction = (prod: AdminTheatreProduction) => {
    setProductions((prev) => {
      const exists = prev.some((t) => t.id === prod.id);
      if (exists) {
        logActivity(`Updated production "${prod.production}"`);
        return prev.map((t) => (t.id === prod.id ? prod : t));
      }
      logActivity(`Added production "${prod.production}"`);
      return [...prev, prod];
    });
    showToast(`Saved production "${prod.production}"`);
  };

  const deleteProduction = (prodId: string) => {
    const target = productions.find((t) => t.id === prodId);
    setProductions((prev) => prev.filter((t) => t.id !== prodId));
    if (target) logActivity(`Removed production "${target.production}"`);
    showToast('Production removed', 'info');
  };

  const toggleProductionStatus = (prodId: string) => {
    setProductions((prev) =>
      prev.map((t) => {
        if (t.id !== prodId) return t;
        const nextStatus: ContentStatus = t.status === 'Published' ? 'Draft' : 'Published';
        showToast(`"${t.production}" marked as ${nextStatus}`, 'info');
        return { ...t, status: nextStatus, lastUpdated: new Date().toISOString().slice(0, 10) };
      })
    );
  };

  const toggleProductionFeatured = (prodId: string) => {
    setProductions((prev) =>
      prev.map((t) => (t.id === prodId ? { ...t, featured: !t.featured } : t))
    );
    showToast('Updated featured production status', 'info');
  };

  const moveProduction = (prodId: string, direction: -1 | 1) => {
    setProductions((prev) => {
      const sorted = [...prev].sort((a, b) => a.sortOrder - b.sortOrder);
      const idx = sorted.findIndex((p) => p.id === prodId);
      const targetIdx = idx + direction;
      if (idx < 0 || targetIdx < 0 || targetIdx >= sorted.length) return prev;
      const [item] = sorted.splice(idx, 1);
      sorted.splice(targetIdx, 0, item);
      return sorted.map((p, i) => ({ ...p, sortOrder: i + 1 }));
    });
  };

  const saveVideo = (video: AdminVideoItem) => {
    setVideos((prev) => {
      const exists = prev.some((v) => v.id === video.id);
      if (exists) {
        logActivity(`Updated video "${video.title}"`);
        return prev.map((v) => (v.id === video.id ? video : v));
      }
      logActivity(`Added video "${video.title}"`);
      return [video, ...prev];
    });
    showToast(`Saved video "${video.title}"`);
  };

  const deleteVideo = (videoId: string) => {
    const target = videos.find((v) => v.id === videoId);
    setVideos((prev) => prev.filter((v) => v.id !== videoId));
    if (target) logActivity(`Removed video "${target.title}"`);
    showToast('Video removed from Showreel', 'info');
  };

  const toggleVideoStatus = (videoId: string) => {
    setVideos((prev) =>
      prev.map((v) =>
        v.id === videoId
          ? { ...v, status: v.status === 'Published' ? 'Draft' : 'Published' }
          : v
      )
    );
    showToast('Updated video publish status', 'info');
  };

  const toggleVideoFeatured = (videoId: string) => {
    setVideos((prev) =>
      prev.map((v) => (v.id === videoId ? { ...v, featured: !v.featured } : v))
    );
    showToast('Updated featured video status', 'info');
  };

  const updateMediaAlt = (assetId: string, altText: string) => {
    setMediaAssets((prev) =>
      prev.map((a) => (a.id === assetId ? { ...a, altText, alt: altText } : a))
    );
    showToast('Updated plate alt description');
  };

  const toggleMediaFeatured = (assetId: string) => {
    setMediaAssets((prev) =>
      prev.map((a) =>
        a.id === assetId ? { ...a, featured: !a.featured, isFeatured: !a.isFeatured } : a
      )
    );
    showToast('Updated featured plate status', 'info');
  };

  const deleteMediaAsset = (assetId: string) => {
    setMediaAssets((prev) => prev.filter((a) => a.id !== assetId));
    logActivity(`Removed media asset ${assetId}`);
    showToast('Media plate removed from studio library', 'info');
  };

  const reorderMediaInCategory = (category: ImageCategory, fromIdx: number, toIdx: number) => {
    setMediaAssets((prev) => {
      const catItems = prev.filter((i) => i.category === category);
      if (toIdx < 0 || toIdx >= catItems.length) return prev;
      const reordered = [...catItems];
      const [moved] = reordered.splice(fromIdx, 1);
      reordered.splice(toIdx, 0, moved);

      let cursor = 0;
      return prev.map((item) => (item.category === category ? reordered[cursor++] : item));
    });
  };

  const createCollection = (payload: {
    topic: string;
    tag: string;
    description: string;
    year: string;
  }) => {
    const created: GalleryCollection = {
      id: `col-${Date.now()}`,
      topic: payload.topic.trim(),
      tag: payload.tag.trim() || 'Moment',
      description: payload.description.trim(),
      year: payload.year.trim() || new Date().getFullYear().toString(),
      status: 'Published',
      photos: [],
    };
    setGalleryCollections((prev) => [created, ...prev]);
    logActivity(`Created gallery topic "${created.topic}"`);
    showToast(`Created topic "${created.topic}"`);
    return created;
  };

  const updateCollection = (collection: GalleryCollection) => {
    setGalleryCollections((prev) =>
      prev.map((c) => (c.id === collection.id ? collection : c))
    );
    logActivity(`Updated gallery topic "${collection.topic}"`);
    showToast(`Saved "${collection.topic}"`);
  };

  const deleteCollection = (collectionId: string) => {
    const target = galleryCollections.find((c) => c.id === collectionId);
    setGalleryCollections((prev) => prev.filter((c) => c.id !== collectionId));
    if (target) logActivity(`Deleted gallery topic "${target.topic}"`);
    showToast('Topic collection removed', 'info');
  };

  const addPhotosToCollection = (collectionId: string, photos: CollectionPhoto[]) => {
    if (photos.length === 0) return;
    setGalleryCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId ? { ...c, photos: [...photos, ...c.photos] } : c
      )
    );
    const target = galleryCollections.find((c) => c.id === collectionId);
    logActivity(`Uploaded ${photos.length} photo(s) to "${target?.topic || 'Collection'}"`);
    showToast(`Added ${photos.length} ${photos.length === 1 ? 'photo' : 'photos'} to moment`);
  };

  const removePhotoFromCollection = (collectionId: string, photoId: string) => {
    setGalleryCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId
          ? { ...c, photos: c.photos.filter((p) => p.id !== photoId) }
          : c
      )
    );
    showToast('Photo removed from collection', 'info');
  };

  const updateCollectionPhotoCaption = (
    collectionId: string,
    photoId: string,
    caption: string
  ) => {
    setGalleryCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId
          ? {
              ...c,
              photos: c.photos.map((p) => (p.id === photoId ? { ...p, caption } : p)),
            }
          : c
      )
    );
  };

  const movePhotoInCollection = (collectionId: string, fromIdx: number, toIdx: number) => {
    setGalleryCollections((prev) =>
      prev.map((c) => {
        if (c.id !== collectionId || toIdx < 0 || toIdx >= c.photos.length) return c;
        const nextPhotos = [...c.photos];
        const [moved] = nextPhotos.splice(fromIdx, 1);
        nextPhotos.splice(toIdx, 0, moved);
        return { ...c, photos: nextPhotos };
      })
    );
  };

  const updateInquiryStatus = (inquiryId: string, status: InquiryStatus) => {
    setInquiries((prev) => prev.map((i) => (i.id === inquiryId ? { ...i, status } : i)));
    showToast(`Inquiry marked as ${status}`, 'info');
  };

  const deleteInquiry = (inquiryId: string) => {
    setInquiries((prev) => prev.filter((i) => i.id !== inquiryId));
    showToast('Inquiry deleted', 'info');
  };

  const addPublicInquiry = (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    const newInquiry: AdminInquiry = {
      id: `inq-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'New',
      isMockData: false,
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    logActivity(`Received inquiry from ${payload.name}`, 'Portal');
  };

  const saveSiteSettings = (settings: AdminSiteSettings) => {
    setSiteSettings(settings);
    logActivity('Updated global site settings & SEO metadata');
    showToast('Site settings saved');
  };

  const saveArtistProfile = (profile: ArtistProfileData) => {
    setArtistProfile(profile);
    setAboutBio(profile.fullBiography);
    logActivity('Updated artist biography & physical profile');
    showToast('Artist profile & biography saved');
  };

  const saveHomeConfig = (config: HomePageConfig) => {
    setHomeConfig(config);
    logActivity('Updated Home Page configuration');
    showToast('Home configuration saved');
  };

  const saveAboutBio = (bio: string) => {
    setAboutBio(bio);
    setArtistProfile((prev) => ({ ...prev, fullBiography: bio }));
    logActivity('Updated artist biography');
    showToast('About biography saved');
  };

  const saveAccountProfile = (profile: AccountProfile) => {
    setAccountProfile(profile);
    logActivity('Updated administrator profile');
    showToast('Administrator profile saved');
  };

  const resetStudioData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPages(MOCK_PAGES);
    setProjects(MOCK_PROJECTS);
    setProductions(MOCK_THEATRE_PRODUCTIONS);
    setVideos(INITIAL_VIDEOS);
    setMediaAssets(MOCK_MEDIA_ASSETS);
    setGalleryCollections(MOCK_GALLERY_COLLECTIONS);
    setInquiries(MOCK_INQUIRIES);
    setSiteSettings(MOCK_SITE_SETTINGS);
    setArtistProfile(DEFAULT_ARTIST_PROFILE);
    setHomeConfig(DEFAULT_HOME_CONFIG);
    setAboutBio(DEFAULT_ARTIST_PROFILE.fullBiography);
    setAccountProfile(DEFAULT_ACCOUNT);
    setActivities(MOCK_RECENT_ACTIVITY);
    showToast('Studio data restored to defaults', 'info');
  };

  return (
    <AdminDataContext.Provider
      value={{
        pages,
        projects,
        productions,
        videos,
        mediaAssets,
        galleryCollections,
        inquiries,
        siteSettings,
        artistProfile,
        homeConfig,
        aboutBio,
        accountProfile,
        activities,
        toasts,
        showToast,
        dismissToast,
        togglePageStatus,
        saveProject,
        deleteProject,
        saveProduction,
        deleteProduction,
        toggleProductionStatus,
        toggleProductionFeatured,
        moveProduction,
        saveVideo,
        deleteVideo,
        toggleVideoStatus,
        toggleVideoFeatured,
        updateMediaAlt,
        toggleMediaFeatured,
        deleteMediaAsset,
        reorderMediaInCategory,
        createCollection,
        updateCollection,
        deleteCollection,
        addPhotosToCollection,
        removePhotoFromCollection,
        updateCollectionPhotoCaption,
        movePhotoInCollection,
        updateInquiryStatus,
        deleteInquiry,
        addPublicInquiry,
        saveSiteSettings,
        saveArtistProfile,
        saveHomeConfig,
        saveAboutBio,
        saveAccountProfile,
        resetStudioData,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) {
    throw new Error('useAdminData must be used within an AdminDataProvider');
  }
  return ctx;
}
