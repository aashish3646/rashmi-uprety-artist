import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { AdminDataProvider } from './context/AdminDataContext';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import { ScrollToTop } from './components/ui/ScrollToTop';

import { GalleryPage } from './pages/GalleryPage';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const TheatrePage = lazy(() =>
  import('./pages/TheatrePage').then((m) => ({ default: m.TheatrePage }))
);
const ProductionDetailPage = lazy(() =>
  import('./pages/ProductionDetailPage').then((m) => ({ default: m.ProductionDetailPage }))
);
const ShowreelPage = lazy(() =>
  import('./pages/ShowreelPage').then((m) => ({ default: m.ShowreelPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

// Lazy-loaded Admin CMS Pages for lean production bundle splitting
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const DashboardPage = lazy(() =>
  import('./pages/admin/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const ContentListPage = lazy(() =>
  import('./pages/admin/ContentListPage').then((m) => ({ default: m.ContentListPage }))
);
const HomePageEditor = lazy(() =>
  import('./pages/admin/HomePageEditor').then((m) => ({ default: m.HomePageEditor }))
);
const AboutPageEditor = lazy(() =>
  import('./pages/admin/AboutPageEditor').then((m) => ({ default: m.AboutPageEditor }))
);
const ProjectListPage = lazy(() =>
  import('./pages/admin/ProjectListPage').then((m) => ({ default: m.ProjectListPage }))
);
const ProjectEditorPage = lazy(() =>
  import('./pages/admin/ProjectEditorPage').then((m) => ({ default: m.ProjectEditorPage }))
);
const TheatreListPage = lazy(() =>
  import('./pages/admin/TheatreListPage').then((m) => ({ default: m.TheatreListPage }))
);
const TheatreEditorPage = lazy(() =>
  import('./pages/admin/TheatreEditorPage').then((m) => ({ default: m.TheatreEditorPage }))
);
const MediaLibraryPage = lazy(() =>
  import('./pages/admin/MediaLibraryPage').then((m) => ({ default: m.MediaLibraryPage }))
);
const GalleryManagerPage = lazy(() =>
  import('./pages/admin/GalleryManagerPage').then((m) => ({ default: m.GalleryManagerPage }))
);
const InquiriesPage = lazy(() =>
  import('./pages/admin/InquiriesPage').then((m) => ({ default: m.InquiriesPage }))
);
const SiteSettingsPage = lazy(() =>
  import('./pages/admin/SiteSettingsPage').then((m) => ({ default: m.SiteSettingsPage }))
);
const AccountPage = lazy(() =>
  import('./pages/admin/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const VideosPage = lazy(() =>
  import('./pages/admin/VideosPage').then((m) => ({ default: m.VideosPage }))
);
const PressLinksPage = lazy(() =>
  import('./pages/admin/PressLinksPage').then((m) => ({ default: m.PressLinksPage }))
);

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] flex items-center justify-center font-sans text-xs tracking-[0.24em] uppercase">
      Loading…
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <AdminDataProvider>
          <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              {/* Public Website Routes */}
              <Route path="/" element={<GalleryPage />} />
              <Route path="/overview" element={<HomePage />} />
              <Route path="/resume" element={<AboutPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:slug" element={<ProductionDetailPage />} />
              <Route path="/theatre" element={<TheatrePage />} />
              <Route path="/theatre/:slug" element={<ProductionDetailPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/showreel" element={<ShowreelPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Admin Login Route */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Protected Admin Dashboard CMS Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/content"
                element={
                  <ProtectedRoute>
                    <ContentListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/content/home"
                element={
                  <ProtectedRoute>
                    <HomePageEditor />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/content/about"
                element={
                  <ProtectedRoute>
                    <AboutPageEditor />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/content/work"
                element={
                  <ProtectedRoute>
                    <ContentListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/content/theatre"
                element={
                  <ProtectedRoute>
                    <ContentListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/content/showreel"
                element={
                  <ProtectedRoute>
                    <ContentListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/content/contact"
                element={
                  <ProtectedRoute>
                    <ContentListPage />
                  </ProtectedRoute>
                }
              />

              {/* Project & Theatre Management */}
              <Route
                path="/admin/projects"
                element={
                  <ProtectedRoute>
                    <ProjectListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/projects/new"
                element={
                  <ProtectedRoute>
                    <ProjectEditorPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/projects/:id"
                element={
                  <ProtectedRoute>
                    <ProjectEditorPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/theatre"
                element={
                  <ProtectedRoute>
                    <TheatreListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/theatre/new"
                element={
                  <ProtectedRoute>
                    <TheatreEditorPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/theatre/:id"
                element={
                  <ProtectedRoute>
                    <TheatreEditorPage />
                  </ProtectedRoute>
                }
              />

              {/* Media & Gallery */}
              <Route
                path="/admin/media"
                element={
                  <ProtectedRoute>
                    <MediaLibraryPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/media/photos"
                element={
                  <ProtectedRoute>
                    <MediaLibraryPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/media/videos"
                element={
                  <ProtectedRoute>
                    <MediaLibraryPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/gallery"
                element={
                  <ProtectedRoute>
                    <GalleryManagerPage />
                  </ProtectedRoute>
                }
              />

              {/* Inquiries, Settings, & Account */}
              <Route
                path="/admin/inquiries"
                element={
                  <ProtectedRoute>
                    <InquiriesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <ProtectedRoute>
                    <SiteSettingsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/account"
                element={
                  <ProtectedRoute>
                    <AccountPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/videos"
                element={
                  <ProtectedRoute>
                    <VideosPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/press"
                element={
                  <ProtectedRoute>
                    <PressLinksPage />
                  </ProtectedRoute>
                }
              />

              {/* Fallback Route */}
              <Route path="*" element={<GalleryPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        </AdminDataProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
