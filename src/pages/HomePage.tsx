import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { GlamourShowcase } from '../components/sections/GlamourShowcase';
import { TheatrePreview } from '../components/sections/TheatrePreview';
import { ShowreelPreview } from '../components/sections/ShowreelPreview';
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
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      <Navbar />
      <main>
        {homeConfig.visibleSections['Hero Monograph'] !== false && <Hero />}
        <GlamourShowcase />
        {homeConfig.visibleSections['Selected Productions'] !== false && <TheatrePreview />}
        <ShowreelPreview />
        {homeConfig.visibleSections['Contact Invitation'] !== false && <ContactCTA />}
      </main>
      <Footer />
    </div>
  );
}
