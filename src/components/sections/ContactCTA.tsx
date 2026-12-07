import { Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { SectionLabel } from '../ui/SectionLabel';
import { CONTACT_IMAGE } from '../../data/contentData';
import { useAdminData } from '../../context/AdminDataContext';

export function ContactCTA() {
  const { artistProfile } = useAdminData();
  const telHref = `tel:${artistProfile.contact.replace(/[^+\d]/g, '')}`;
  const mailHref = `mailto:${artistProfile.email}`;

  return (
    <section className="relative py-14 sm:py-22 md:py-28 bg-monograph-paper border-t border-[#1C1917]/10 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <SectionLabel index="02">CONNECT &amp; COLLABORATE</SectionLabel>

            <h2 className="font-serif text-[2.6rem] sm:text-6xl lg:text-7xl leading-[0.95] text-[#1C1917] uppercase font-light tracking-tight">
              LET&apos;S CREATE{' '}
              <span className="italic text-[#9E472A] block sm:inline">MEANINGFUL WORK.</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#665E54] max-w-xl leading-relaxed">
              {artistProfile.introParagraphs[3] || ''}
            </p>

            <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl font-sans text-xs">
              <div className="space-y-2">
                <span className="block text-[10px] tracking-[0.22em] uppercase text-[#9E472A]">
                  ARTIST PROFILE
                </span>
                <p className="text-[#1C1917] font-medium">
                  Height: {artistProfile.height} · Weight: {artistProfile.weight}
                </p>
                <p className="text-[#665E54]">
                  Complexion: {artistProfile.complexion}
                </p>
              </div>

              <div className="space-y-2">
                <span className="block text-[10px] tracking-[0.22em] uppercase text-[#9E472A]">
                  DIRECT CONTACT
                </span>
                <a
                  href={telHref}
                  className="flex items-center gap-2 text-[#1C1917] hover:text-[#9E472A] transition-colors font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-[#9E472A]" />
                  <span>{artistProfile.contact}</span>
                </a>
                <a
                  href={mailHref}
                  className="flex items-center gap-2 text-[#1C1917] hover:text-[#9E472A] transition-colors"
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

            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <Button
                to="/contact"
                variant="sienna"
                className="w-full sm:w-auto"
                ariaLabel="Send a casting or collaboration inquiry"
              >
                SEND INQUIRY →
              </Button>
              <Button
                to="/about"
                variant="outline"
                className="w-full sm:w-auto"
                ariaLabel="Read full biography and credentials"
              >
                ABOUT RASHMI
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#ECE6DA] p-2.5 sm:p-3 border border-[#1C1917]/12 shadow-[0_20px_50px_rgba(28,25,23,0.1)] max-w-xs sm:max-w-sm mx-auto lg:ml-auto">
              <div className="aspect-[3/4] overflow-hidden bg-[#E2DACB]">
                <img
                  src={CONTACT_IMAGE.src}
                  alt={CONTACT_IMAGE.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
              <div className="pt-3 flex items-center justify-between font-sans text-[10px] tracking-[0.22em] uppercase text-[#665E54]">
                <span>{artistProfile.location}</span>
                <span className="text-[#9E472A]">AVAILABLE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
