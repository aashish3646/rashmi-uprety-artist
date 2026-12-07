import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { TheatrePreview } from '../components/sections/TheatrePreview';
import { ContactCTA } from '../components/sections/ContactCTA';
import { useAdminData } from '../context/AdminDataContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  const { homeConfig, siteSettings } = useAdminData();

  usePageMeta({
    title: siteSettings.metaTitle,
    description: siteSettings.metaDescription,
  });

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#1C1917]">
      <Navbar />
      <main>
        {homeConfig.visibleSections['Hero Monograph'] !== false && <Hero />}
        {homeConfig.visibleSections['Selected Productions'] !== false && <TheatrePreview />}
        {homeConfig.visibleSections['Contact Invitation'] !== false && <ContactCTA />}
      </main>
      <Footer />
    </div>
  );
}
