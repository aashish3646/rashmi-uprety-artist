import { ExternalLink, Play } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { ImageReveal } from '../ui/ImageReveal';
import { Button } from '../ui/Button';
import { WORK_PROJECTS, WorkProject } from '../../data/contentData';

export interface SelectedWorkProps {
  projects?: WorkProject[];
  showHeader?: boolean;
  showBottomCta?: boolean;
}

export function SelectedWork({
  projects = WORK_PROJECTS,
  showHeader = true,
  showBottomCta = true,
}: SelectedWorkProps) {
  return (
    <section className="py-14 sm:py-22 md:py-32 bg-[#FFFFFF] border-t border-[#0A0A0A]/10">
      <div className="container-custom">
        {showHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-8 sm:pb-12 border-b border-[#0A0A0A]/12">
            <div>
              <SectionLabel index="02">STAGE &amp; SCREEN</SectionLabel>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0A0A0A] mt-2 sm:mt-3 uppercase font-light tracking-tight">
                SELECTED <span className="italic text-[#0A0A0A]">WORK</span>
              </h2>
            </div>
            <p className="font-sans text-[11px] sm:text-xs text-[#525252] tracking-[0.18em] sm:tracking-[0.2em] uppercase max-w-xs md:text-right">
              Lead theatrical roles, solo work, and independent cinema
            </p>
          </div>
        )}

        <div className="divide-y divide-[#0A0A0A]/10">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const isLandscape = project.orientation === 'landscape';

            return (
              <article
                key={project.id}
                className="py-10 sm:py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`${
                    isLandscape ? 'lg:col-span-7' : 'lg:col-span-5 lg:col-start-1'
                  } ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <ImageReveal
                    src={project.image}
                    alt={project.alt}
                    aspectRatio={isLandscape ? '16/10' : '4/5'}
                    objectPosition={project.objectPosition}
                    framed
                    caption={`${project.medium} · ${project.year}`}
                    className={`shadow-[0_18px_45px_rgba(10,10,10,0.08)] ${
                      !isLandscape ? 'max-w-sm sm:max-w-md mx-auto lg:mx-0' : ''
                    }`}
                  />
                </div>

                <div
                  className={`${isLandscape ? 'lg:col-span-5' : 'lg:col-span-7'} space-y-4 sm:space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="font-sans text-xs text-[#0A0A0A] tracking-[0.28em] font-semibold">
                      {project.number}
                    </span>
                    <span className="h-[1px] w-7 sm:w-8 bg-[#0A0A0A]/20" aria-hidden="true" />
                    <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#525252]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] font-light tracking-tight">
                    {project.title}
                  </h3>

                  <p className="font-sans text-sm sm:text-base text-[#525252] leading-relaxed max-w-xl">
                    {project.synopsis}
                  </p>

                  <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#0A0A0A]/10 font-sans">
                    <div>
                      <dt className="text-[10px] tracking-[0.22em] uppercase text-[#525252]">ROLE</dt>
                      <dd className="text-xs font-medium text-[#0A0A0A] mt-1">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] tracking-[0.22em] uppercase text-[#525252]">CREDITS</dt>
                      <dd className="text-xs font-medium text-[#0A0A0A] mt-1">{project.director}</dd>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-[10px] tracking-[0.22em] uppercase text-[#525252]">YEAR</dt>
                      <dd className="text-xs font-medium text-[#0A0A0A] mt-1">{project.year}</dd>
                    </div>
                  </dl>

                  {project.links && project.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F4F5] border border-[#0A0A0A]/12 text-[10px] tracking-[0.16em] uppercase text-[#0A0A0A] hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
                        >
                          {link.type === 'video' ? (
                            <Play className="w-3 h-3 text-[#0A0A0A]" />
                          ) : (
                            <ExternalLink className="w-3 h-3 text-[#0A0A0A]" />
                          )}
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {showBottomCta && (
          <div className="pt-6 sm:pt-8 text-center">
            <Button
              to="/work"
              variant="outline"
              className="w-full sm:w-auto"
              ariaLabel="View complete archive"
            >
              VIEW COMPLETE ARCHIVE →
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
