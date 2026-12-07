import { Phone, Mail, MapPin } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ImageReveal } from '../components/ui/ImageReveal';
import { Button } from '../components/ui/Button';
import { useAdminData } from '../context/AdminDataContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  const { artistProfile } = useAdminData();

  usePageMeta({
    title: `About — ${artistProfile.name}`,
    description: artistProfile.fullBiography,
  });

  const telHref = `tel:${artistProfile.contact.replace(/[^+\d]/g, '')}`;
  const mailHref = `mailto:${artistProfile.email}`;

  return (
    <div className="min-h-screen bg-monograph-paper text-[#1C1917]">
      <Navbar />
      <main className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="pb-8 sm:pb-12 border-b border-[#1C1917]/12 mb-10 sm:mb-14">
            <SectionLabel index="02">BIOGRAPHY &amp; PROFILE</SectionLabel>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#1C1917] uppercase font-light mt-2 sm:mt-3 tracking-tight">
              ABOUT <span className="italic text-[#9E472A]">RASHMI</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <ImageReveal
                src={artistProfile.profileImage}
                alt={`${artistProfile.name} editorial portrait`}
                aspectRatio="3/4"
                framed
                caption={`${artistProfile.name.toUpperCase()} · ${artistProfile.location.toUpperCase()}`}
                objectPosition="center 18%"
                priority
                className="max-w-sm sm:max-w-md mx-auto lg:mx-0 shadow-[0_24px_60px_rgba(28,25,23,0.1)]"
              />
            </div>

            <div className="lg:col-span-7 space-y-7 sm:space-y-9">
              <div className="space-y-4">
                <span className="font-serif italic text-3xl sm:text-4xl text-[#9E472A] block">
                  {artistProfile.greeting},
                </span>
                <p className="font-serif text-2xl sm:text-3xl leading-[1.3] text-[#1C1917] font-light">
                  {artistProfile.introParagraphs[0]}
                </p>
              </div>

              <div className="space-y-4 font-sans text-sm sm:text-base text-[#665E54] leading-relaxed">
                <p>{artistProfile.fullBiography}</p>
                <p>{artistProfile.theatreJourney}</p>
                <p>{artistProfile.interests}</p>
              </div>

              {/* Personal Profile & Direct Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-5 border-t border-[#1C1917]/12">
                <div className="bg-[#ECE6DA] p-5 sm:p-6 border border-[#1C1917]/10 space-y-3 font-sans">
                  <span className="block text-[10px] tracking-[0.24em] uppercase text-[#9E472A] font-medium">
                    ARTIST PROFILE
                  </span>
                  <dl className="space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between border-b border-[#1C1917]/8 pb-1.5">
                      <dt className="text-[#665E54]">Profession</dt>
                      <dd className="font-medium text-[#1C1917]">{artistProfile.profession}</dd>
                    </div>
                    <div className="flex justify-between border-b border-[#1C1917]/8 pb-1.5">
                      <dt className="text-[#665E54]">Height</dt>
                      <dd className="font-medium text-[#1C1917]">{artistProfile.height}</dd>
                    </div>
                    <div className="flex justify-between border-b border-[#1C1917]/8 pb-1.5">
                      <dt className="text-[#665E54]">Weight</dt>
                      <dd className="font-medium text-[#1C1917]">{artistProfile.weight}</dd>
                    </div>
                    <div className="flex justify-between border-b border-[#1C1917]/8 pb-1.5">
                      <dt className="text-[#665E54]">Complexion</dt>
                      <dd className="font-medium text-[#1C1917]">{artistProfile.complexion}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#665E54]">Location</dt>
                      <dd className="font-medium text-[#1C1917]">{artistProfile.location}</dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-[#ECE6DA] p-5 sm:p-6 border border-[#1C1917]/10 space-y-4 font-sans">
                  <span className="block text-[10px] tracking-[0.24em] uppercase text-[#9E472A] font-medium">
                    COLLABORATE &amp; CONTACT
                  </span>
                  <p className="text-xs sm:text-sm text-[#665E54] leading-relaxed">
                    {artistProfile.introParagraphs[2] || ''}
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-[#1C1917]">
                    <a
                      href={telHref}
                      className="flex items-center gap-2 hover:text-[#9E472A] transition-colors font-medium"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#9E472A]" />
                      <span>{artistProfile.contact}</span>
                    </a>
                    <a
                      href={mailHref}
                      className="flex items-center gap-2 hover:text-[#9E472A] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#9E472A]" />
                      <span>{artistProfile.email}</span>
                    </a>
                    <span className="flex items-center gap-2 text-[#665E54]">
                      <MapPin className="w-3.5 h-3.5 text-[#9E472A]" />
                      <span>{artistProfile.location}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Button
                  to="/work"
                  variant="primary"
                  className="w-full sm:w-auto"
                  ariaLabel="Explore Rashmi Uprety productions"
                >
                  EXPLORE MY WORK →
                </Button>
                <Button
                  to="/contact"
                  variant="outline"
                  className="w-full sm:w-auto"
                  ariaLabel="Contact Rashmi Uprety"
                >
                  COLLABORATE
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
