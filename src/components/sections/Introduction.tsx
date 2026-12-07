import { ImageReveal } from '../ui/ImageReveal';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { INTRO_IMAGE, ARTIST_BIOGRAPHY } from '../../data/contentData';

export function Introduction() {
  return (
    <section className="py-14 sm:py-22 md:py-32 bg-[#F5F1E8] border-t border-[#1C1917]/10">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Framed Studio Portrait */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ImageReveal
              src={INTRO_IMAGE.src}
              alt={INTRO_IMAGE.alt}
              aspectRatio="3/4"
              framed
              caption="PLATE II · STUDIO MONOGRAPH"
              objectPosition="center 18%"
              className="max-w-sm sm:max-w-md mx-auto lg:mx-0 shadow-[0_20px_50px_rgba(28,25,23,0.08)]"
            />
          </div>

          {/* Editorial Statement */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 sm:space-y-8">
            <SectionLabel index="01">THE ARTIST</SectionLabel>

            <blockquote className="font-serif text-2xl sm:text-4xl lg:text-5xl leading-[1.2] text-[#1C1917] font-light">
              “{ARTIST_BIOGRAPHY.quote}”
            </blockquote>

            <p className="font-sans text-sm sm:text-base text-[#665E54] leading-relaxed max-w-2xl">
              {ARTIST_BIOGRAPHY.summary}
            </p>

            {/* Craft & Disciplines Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 pt-4 border-t border-[#1C1917]/10">
              {ARTIST_BIOGRAPHY.disciplines.map((item, index) => (
                <div key={item} className="space-y-1 bg-[#ECE6DA]/50 sm:bg-transparent p-3 sm:p-0 border sm:border-0 border-[#1C1917]/8">
                  <span className="block font-sans text-[10px] tracking-[0.22em] text-[#9E472A]">
                    0{index + 1}
                  </span>
                  <span className="block font-sans text-xs tracking-[0.06em] text-[#1C1917] font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <Button to="/about" variant="text" ariaLabel="Read full biography and credentials">
                READ BIOGRAPHY &amp; CREDITS →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
