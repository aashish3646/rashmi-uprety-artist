import { Phone, Mail, MapPin, Award, Globe, Sparkles, GraduationCap, Users } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ImageReveal } from '../components/ui/ImageReveal';
import { Button } from '../components/ui/Button';
import { useAdminData } from '../context/AdminDataContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { RESUME_DATA } from '../data/contentData';

export function AboutPage() {
  const { artistProfile, productions } = useAdminData();

  usePageMeta({
    title: `Resume & Profile — ${artistProfile.name}`,
    description: artistProfile.fullBiography,
  });

  const telHref = `tel:${artistProfile.contact.replace(/[^+\d]/g, '')}`;
  const mailHref = `mailto:${artistProfile.email}`;
  const publishedProductions = productions.filter((p) => p.status === 'Published');

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      <Navbar />
      <main className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24">
        <div className="container-custom space-y-16 sm:space-y-24">
          {/* Page Header */}
          <div className="pb-8 sm:pb-12 border-b border-[#0A0A0A]/12">
            <SectionLabel index="03">RESUME &amp; ARTIST PROFILE</SectionLabel>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#0A0A0A] uppercase font-light mt-2 sm:mt-3 tracking-tight">
              RASHMI <span className="italic">RESUME</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm tracking-[0.22em] uppercase text-[#525252] mt-4">
              {RESUME_DATA.identity}
            </p>
          </div>

          {/* 01. Personal Profile & Introduction */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <ImageReveal
                src={artistProfile.profileImage}
                alt={`${artistProfile.name} portrait`}
                aspectRatio="3/4"
                framed
                caption={`${artistProfile.name.toUpperCase()} · ${artistProfile.location.toUpperCase()}`}
                objectPosition="center 18%"
                priority
                className="max-w-sm sm:max-w-md mx-auto lg:mx-0 shadow-[0_24px_60px_rgba(10,10,10,0.08)]"
              />
            </div>

            <div className="lg:col-span-7 space-y-7 sm:space-y-8">
              <div className="space-y-3">
                <span className="font-serif italic text-3xl sm:text-4xl text-[#0A0A0A] block">
                  {artistProfile.greeting},
                </span>
                <p className="font-serif text-2xl sm:text-3xl leading-[1.3] text-[#0A0A0A] font-light">
                  {artistProfile.introParagraphs[0]}
                </p>
              </div>

              <div className="space-y-4 font-sans text-sm sm:text-base text-[#525252] leading-relaxed">
                <p>{artistProfile.fullBiography}</p>
                <p>{artistProfile.theatreJourney}</p>
              </div>

              {/* Personal Profile + Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-5 border-t border-[#0A0A0A]/12">
                <div className="bg-[#F4F4F5] p-5 sm:p-6 border border-[#0A0A0A]/12 space-y-3 font-sans">
                  <span className="block text-[10px] tracking-[0.24em] uppercase text-[#0A0A0A] font-semibold">
                    01 · PERSONAL PROFILE
                  </span>
                  <dl className="space-y-2 text-xs sm:text-sm">
                    {RESUME_DATA.personalProfile.map((item) => (
                      <div key={item.label} className="border-b border-[#0A0A0A]/8 pb-1.5 last:border-0 last:pb-0">
                        <dt className="text-[11px] uppercase tracking-wider text-[#525252]">{item.label}</dt>
                        <dd className="font-medium text-[#0A0A0A] mt-0.5">{item.value}</dd>
                      </div>
                    ))}
                    <div className="pt-1 flex justify-between border-t border-[#0A0A0A]/8">
                      <dt className="text-[#525252]">Height / Weight</dt>
                      <dd className="font-medium text-[#0A0A0A]">
                        {artistProfile.height} · {artistProfile.weight}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-[#F4F4F5] p-5 sm:p-6 border border-[#0A0A0A]/12 space-y-4 font-sans">
                  <span className="block text-[10px] tracking-[0.24em] uppercase text-[#0A0A0A] font-semibold">
                    DIRECT CONTACT
                  </span>
                  <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                    {artistProfile.introParagraphs[3] || ''}
                  </p>
                  <div className="space-y-2.5 text-xs sm:text-sm text-[#0A0A0A]">
                    <a href={telHref} className="flex items-center gap-2 hover:underline font-medium">
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>{artistProfile.contact}</span>
                    </a>
                    <a href={mailHref} className="flex items-center gap-2 hover:underline break-all">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>{artistProfile.email}</span>
                    </a>
                    <span className="flex items-center gap-2 text-[#525252]">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-[#0A0A0A]" />
                      <span>{artistProfile.location}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 02 & 03. Acting / Theatre Experience & Plays */}
          <section className="pt-12 border-t border-[#0A0A0A]/12 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
              <div className="lg:col-span-5 space-y-4">
                <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#525252]">
                  02 · ACTING &amp; THEATRE EXPERIENCE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] font-light">
                  Stage Craft &amp; Productions
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-2 font-sans text-sm text-[#0A0A0A]">
                  {RESUME_DATA.actingExperience.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 py-1.5 border-b border-[#0A0A0A]/8">
                      <span className="w-1.5 h-1.5 bg-[#0A0A0A] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#525252]">
                  PLAYS &amp; PRODUCTIONS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {publishedProductions.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-4 sm:p-5 bg-[#FAFAFA] border border-[#0A0A0A]/12 space-y-1.5"
                    >
                      <h3 className="font-serif text-xl text-[#0A0A0A] leading-snug">
                        {prod.production}
                      </h3>
                      <p className="font-sans text-xs font-medium text-[#0A0A0A]">
                        {prod.character}
                      </p>
                      <p className="font-sans text-[11px] text-[#525252]">
                        {[prod.company, prod.venue, prod.year].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 04. Character Experience & Acting Interests */}
          <section className="pt-12 border-t border-[#0A0A0A]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
            <div className="lg:col-span-7 space-y-5">
              <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#525252]">
                03 · CHARACTER EXPERIENCE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] font-light">
                Roles I Have Embodied
              </h2>
              <div className="space-y-4">
                {RESUME_DATA.characters.map((ch) => (
                  <div key={ch.role} className="p-5 bg-[#F4F4F5] border border-[#0A0A0A]/12 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl text-[#0A0A0A]">{ch.role}</h3>
                      <span className="font-sans text-xs uppercase tracking-wider text-[#525252]">
                        {ch.play}
                      </span>
                    </div>
                    <p className="font-sans text-sm text-[#525252]">{ch.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#525252]">
                04 · ACTING INTERESTS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] font-light">
                Stories I Gravitate Toward
              </h2>
              <div className="p-6 bg-[#0A0A0A] text-[#FFFFFF] space-y-4">
                <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#E5E5E5]">
                  <Sparkles className="w-4 h-4" />
                  <span>Cinema &amp; Theatre</span>
                </div>
                <ul className="space-y-2.5 font-sans text-sm">
                  {RESUME_DATA.actingInterests.map((interest) => (
                    <li key={interest} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#FFFFFF] shrink-0" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 05 & 06. Skills & Education */}
          <section className="pt-12 border-t border-[#0A0A0A]/12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#525252]">
                  05 · SKILLS &amp; EDUCATION
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] font-light mt-1">
                  Craft, Production &amp; Academic Background
                </h2>
              </div>
              <div className="p-4 bg-[#F4F4F5] border border-[#0A0A0A]/12 flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#0A0A0A] shrink-0 mt-0.5" />
                <div className="font-sans text-xs">
                  <div className="font-semibold text-[#0A0A0A]">{RESUME_DATA.education.degree}</div>
                  <div className="text-[#525252]">
                    {RESUME_DATA.education.institution} · {RESUME_DATA.education.university}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-[#FAFAFA] border border-[#0A0A0A]/12 space-y-4">
                <h3 className="font-serif text-2xl text-[#0A0A0A]">Performing Arts</h3>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.skills.performingArts.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 bg-[#FFFFFF] border border-[#0A0A0A]/15 font-sans text-xs text-[#0A0A0A]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-[#FAFAFA] border border-[#0A0A0A]/12 space-y-4">
                <h3 className="font-serif text-2xl text-[#0A0A0A]">Theatre Production</h3>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.skills.theatreProduction.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 bg-[#FFFFFF] border border-[#0A0A0A]/15 font-sans text-xs text-[#0A0A0A]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-[#FAFAFA] border border-[#0A0A0A]/12 space-y-4">
                <h3 className="font-serif text-2xl text-[#0A0A0A]">Other Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.skills.otherSkills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 bg-[#FFFFFF] border border-[#0A0A0A]/15 font-sans text-xs text-[#0A0A0A]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 07, 08, 09. Workshops, International Exposure & Mentoring */}
          <section className="pt-12 border-t border-[#0A0A0A]/12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#F4F4F5] border border-[#0A0A0A]/12 space-y-4">
              <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#525252] font-sans">
                <Award className="w-4 h-4 text-[#0A0A0A]" />
                <span>06 · WORKSHOPS &amp; TRAINING</span>
              </div>
              <div className="space-y-4">
                {RESUME_DATA.workshops.map((w) => (
                  <div key={w.title} className="space-y-1">
                    <h3 className="font-serif text-xl text-[#0A0A0A]">{w.title}</h3>
                    <p className="font-sans text-[11px] uppercase tracking-wider text-[#525252]">
                      {w.organization}
                    </p>
                    <p className="font-sans text-xs text-[#525252] leading-relaxed">{w.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#F4F4F5] border border-[#0A0A0A]/12 space-y-4">
              <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#525252] font-sans">
                <Globe className="w-4 h-4 text-[#0A0A0A]" />
                <span>07 · FESTIVAL EXPOSURE</span>
              </div>
              <div className="space-y-4">
                {RESUME_DATA.festivalExposure.map((f) => (
                  <div key={f.title} className="space-y-1">
                    <h3 className="font-serif text-xl text-[#0A0A0A]">{f.title}</h3>
                    <p className="font-sans text-[11px] uppercase tracking-wider text-[#525252]">
                      {f.location}
                    </p>
                    <p className="font-sans text-xs text-[#525252] leading-relaxed">{f.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#F4F4F5] border border-[#0A0A0A]/12 space-y-4">
              <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#525252] font-sans">
                <Users className="w-4 h-4 text-[#0A0A0A]" />
                <span>08 · MENTORING &amp; OTHER</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#0A0A0A]">{RESUME_DATA.mentoring.school}</h3>
                <ul className="space-y-2 font-sans text-xs text-[#525252] leading-relaxed">
                  {RESUME_DATA.mentoring.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[#0A0A0A] mt-1.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                  {RESUME_DATA.otherExperience.slice(0, 3).map((exp) => (
                    <li key={exp} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[#0A0A0A] mt-1.5 shrink-0" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Certificates & Training Archive */}
          {RESUME_DATA.certificateImages.length > 0 && (
            <section className="pt-12 border-t border-[#0A0A0A]/12 space-y-6">
              <div>
                <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#525252]">
                  09 · CERTIFICATES &amp; RECOGNITION
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] font-light mt-1">
                  Workshops &amp; Festival Certificates
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {RESUME_DATA.certificateImages.map((src, idx) => (
                  <div
                    key={src}
                    className="bg-[#F4F4F5] border border-[#0A0A0A]/12 overflow-hidden aspect-[4/3]"
                  >
                    <img
                      src={src}
                      alt={`Rashmi Uprety theatre workshop certificate ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bottom CTA */}
          <div className="pt-8 border-t border-[#0A0A0A]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-serif text-2xl text-[#0A0A0A]">
              Interested in working together on stage or screen?
            </p>
            <div className="flex flex-wrap gap-3">
              <Button to="/theatre" variant="primary" ariaLabel="View theatre productions">
                EXPLORE THEATRE →
              </Button>
              <Button to="/gallery" variant="outline" ariaLabel="View gallery">
                VIEW GALLERY
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
