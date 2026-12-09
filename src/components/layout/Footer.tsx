import { Link } from 'react-router-dom';
import { ArrowUp, Phone, Mail } from 'lucide-react';
import { NAV_LINKS } from '../../data/contentData';
import { useAdminData } from '../../context/AdminDataContext';

export function Footer() {
  const { artistProfile, siteSettings } = useAdminData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const telHref = `tel:${artistProfile.contact.replace(/[^+\d]/g, '')}`;
  const mailHref = `mailto:${artistProfile.email}`;

  return (
    <footer className="bg-[#F4F4F5] border-t border-[#0A0A0A]/12 pt-14 sm:pt-20 pb-24 lg:pb-12 text-[#0A0A0A]">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-14 border-b border-[#0A0A0A]/12">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block group">
              <span className="font-serif text-3xl md:text-4xl tracking-[0.12em] text-[#0A0A0A] group-hover:text-[#0A0A0A] transition-colors">
                {artistProfile.name.toUpperCase()}
              </span>
              <span className="block font-sans text-[11px] tracking-[0.28em] text-[#525252] uppercase mt-1">
                {artistProfile.profession}
              </span>
            </Link>
            <p className="font-sans text-sm text-[#525252] max-w-sm leading-relaxed pt-1">
              {artistProfile.fullBiography}
            </p>
            <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#525252] pt-1">
              {artistProfile.location} · {artistProfile.height} · {artistProfile.weight}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4 font-sans text-xs tracking-[0.18em] text-[#525252]">
            <span className="block text-[#0A0A0A] uppercase tracking-[0.24em] font-medium">
              PORTFOLIO
            </span>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-3 hover:text-[#0A0A0A] transition-colors"
                  >
                    <span className="text-[10px] text-[#525252]/70">{item.number}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4 font-sans text-xs tracking-[0.14em] text-[#525252]">
            <span className="block text-[#0A0A0A] uppercase tracking-[0.24em] font-medium">
              DIRECT CONTACT &amp; SOCIAL
            </span>
            <div className="space-y-2.5 text-sm tracking-normal text-[#0A0A0A]">
              <a
                href={telHref}
                className="flex items-center gap-2 hover:text-[#0A0A0A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#0A0A0A]" />
                <span>{artistProfile.contact}</span>
              </a>
              <a
                href={mailHref}
                className="flex items-center gap-2 hover:text-[#0A0A0A] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#0A0A0A]" />
                <span>{artistProfile.email}</span>
              </a>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-[11px] tracking-[0.18em] uppercase">
              {siteSettings.instagramUrl && (
                <a href={siteSettings.instagramUrl} target="_blank" rel="noreferrer" className="text-[#0A0A0A] hover:underline">
                  Instagram
                </a>
              )}
              {siteSettings.facebookUrl && (
                <a href={siteSettings.facebookUrl} target="_blank" rel="noreferrer" className="text-[#0A0A0A] hover:underline">
                  Facebook
                </a>
              )}
              {siteSettings.youtubeUrl && (
                <a href={siteSettings.youtubeUrl} target="_blank" rel="noreferrer" className="text-[#0A0A0A] hover:text-[#0A0A0A]">
                  YouTube
                </a>
              )}
              {siteSettings.tiktokUrl && (
                <a href={siteSettings.tiktokUrl} target="_blank" rel="noreferrer" className="text-[#0A0A0A] hover:text-[#0A0A0A]">
                  TikTok
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[11px] text-[#525252] tracking-[0.18em] uppercase">
          <div>© {new Date().getFullYear()} {artistProfile.name.toUpperCase()} · ALL RIGHTS RESERVED</div>
          <div className="flex items-center gap-6">
            <span>{artistProfile.location}</span>
            <Link
              to="/admin"
              className="text-[#525252] hover:text-[#0A0A0A] transition-colors"
            >
              Studio CMS
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#0A0A0A] hover:text-[#0A0A0A] transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
