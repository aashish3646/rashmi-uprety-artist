import { useState, FormEvent } from 'react';
import { CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { CONTACT_IMAGE } from '../data/contentData';
import { useAdminData } from '../context/AdminDataContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  const { addPublicInquiry, artistProfile, siteSettings } = useAdminData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Feature Film / Screen');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  usePageMeta({
    title: `Contact — ${artistProfile.name}`,
    description: `Connect with ${artistProfile.name} for theatre, film, and creative collaborations.`,
  });

  const telHref = `tel:${artistProfile.contact.replace(/[^+\d]/g, '')}`;
  const mailHref = `mailto:${artistProfile.email}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    addPublicInquiry({
      name: name.trim(),
      email: email.trim(),
      subject: inquiryType,
      message: message.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-monograph-paper text-[#0A0A0A]">
      <Navbar />
      <main className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-24">
        <div className="container-custom">
          <div className="pb-8 sm:pb-12 border-b border-[#0A0A0A]/12 mb-10 sm:mb-14">
            <SectionLabel index="06">COLLABORATE &amp; INQUIRIES</SectionLabel>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-[#0A0A0A] uppercase font-light mt-2 sm:mt-3 tracking-tight">
              GET IN <span className="italic text-[#0A0A0A]">TOUCH</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 order-1 lg:order-2">
              {submitted ? (
                <div className="bg-[#F4F4F5] p-7 sm:p-14 border border-[#0A0A0A]/12 space-y-6">
                  <div className="w-12 h-12 rounded-full bg-[#0A0A0A]/15 text-[#0A0A0A] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <span className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#0A0A0A]">
                      INQUIRY RECEIVED
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A]">
                      Thank you, {name}.
                    </h2>
                    <p className="font-sans text-sm text-[#525252] leading-relaxed max-w-lg">
                      Your message regarding <strong className="text-[#0A0A0A]">{inquiryType}</strong> has been logged. Rashmi will respond to <span className="underline">{email}</span> shortly.
                    </p>
                  </div>
                  <div className="pt-2">
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                    >
                      SEND ANOTHER INQUIRY
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 sm:space-y-6 bg-[#F4F4F5] p-6 sm:p-12 border border-[#0A0A0A]/12 shadow-[0_20px_50px_rgba(10,10,10,0.06)]"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-sans text-[11px] tracking-[0.22em] text-[#525252] uppercase mb-2"
                      >
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#FFFFFF] border border-[#0A0A0A]/15 px-4 py-3.5 min-h-[48px] text-[#0A0A0A] placeholder:text-[#525252]/50 focus:outline-none focus:border-[#0A0A0A] transition-colors font-sans text-base sm:text-sm rounded-none"
                        placeholder="Full name or casting office"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-sans text-[11px] tracking-[0.22em] text-[#525252] uppercase mb-2"
                      >
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#FFFFFF] border border-[#0A0A0A]/15 px-4 py-3.5 min-h-[48px] text-[#0A0A0A] placeholder:text-[#525252]/50 focus:outline-none focus:border-[#0A0A0A] transition-colors font-sans text-base sm:text-sm rounded-none"
                        placeholder="you@production.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiryType"
                      className="block font-sans text-[11px] tracking-[0.22em] text-[#525252] uppercase mb-2"
                    >
                      PROJECT NATURE
                    </label>
                    <select
                      id="inquiryType"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full bg-[#FFFFFF] border border-[#0A0A0A]/15 px-4 py-3.5 min-h-[48px] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] transition-colors font-sans text-base sm:text-sm rounded-none"
                    >
                      <option value="Feature Film / Screen">Feature Film / Screen</option>
                      <option value="Theatre / Stage Production">Theatre / Stage Production</option>
                      <option value="Editorial / Commercial">Editorial / Commercial</option>
                      <option value="Collaboration / Workshop">Collaboration / Workshop</option>
                      <option value="Press & Interview">Press &amp; Interview</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-sans text-[11px] tracking-[0.22em] text-[#525252] uppercase mb-2"
                    >
                      PROJECT BRIEF / DATES *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#FFFFFF] border border-[#0A0A0A]/15 p-4 text-[#0A0A0A] placeholder:text-[#525252]/50 focus:outline-none focus:border-[#0A0A0A] transition-colors font-sans text-base sm:text-sm rounded-none"
                      placeholder="Share production details, timeline, character notes, or audition schedule..."
                    />
                  </div>

                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="sienna"
                      className="w-full sm:w-auto"
                      ariaLabel="Submit booking inquiry"
                    >
                      SUBMIT INQUIRY →
                    </Button>
                  </div>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <div className="bg-[#F4F4F5] border border-[#0A0A0A]/12 p-5 sm:p-6 space-y-4 font-sans text-xs">
                <span className="block text-[10px] tracking-[0.22em] uppercase text-[#0A0A0A] font-medium">
                  DIRECT DETAILS
                </span>
                <div className="space-y-2.5 text-sm text-[#0A0A0A]">
                  <a
                    href={telHref}
                    className="flex items-center gap-2.5 hover:text-[#0A0A0A] transition-colors font-medium"
                  >
                    <Phone className="w-4 h-4 text-[#0A0A0A]" />
                    <span>{artistProfile.contact}</span>
                  </a>
                  <a
                    href={mailHref}
                    className="flex items-center gap-2.5 hover:text-[#0A0A0A] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#0A0A0A]" />
                    <span>{artistProfile.email}</span>
                  </a>
                  <span className="flex items-center gap-2.5 text-[#525252]">
                    <MapPin className="w-4 h-4 text-[#0A0A0A]" />
                    <span>{artistProfile.location}</span>
                  </span>
                </div>

                <div className="pt-3 border-t border-[#0A0A0A]/10 flex flex-wrap gap-3 text-[11px] uppercase tracking-wider">
                  {siteSettings.instagramUrl && (
                    <a href={siteSettings.instagramUrl} target="_blank" rel="noreferrer" className="text-[#0A0A0A] hover:text-[#0A0A0A]">
                      Instagram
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

              <div className="bg-[#F4F4F5] p-2.5 sm:p-3 border border-[#0A0A0A]/12 max-w-xs sm:max-w-sm shadow-md">
                <div className="aspect-[3/4] overflow-hidden bg-[#E2DACB]">
                  <img
                    src={CONTACT_IMAGE.src}
                    alt={CONTACT_IMAGE.alt}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>
                <div className="pt-3 flex items-center justify-between font-sans text-[10px] tracking-[0.22em] uppercase text-[#525252]">
                  <span>{artistProfile.location}</span>
                  <span className="text-[#0A0A0A]">DIRECT PORTAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
