import { motion, useReducedMotion } from 'framer-motion';

export interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  aspectRatio?: string;
  priority?: boolean;
  objectPosition?: string;
  framed?: boolean;
  caption?: string;
}

export function ImageReveal({
  src,
  alt,
  className = '',
  imageClassName = '',
  aspectRatio,
  priority = false,
  objectPosition = 'center 20%',
  framed = false,
  caption,
}: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <figure className={`group ${framed ? 'bg-[#ECE6DA] p-2.5 sm:p-3.5 border border-[#1C1917]/12' : ''} ${className}`}>
      <div
        className={`relative overflow-hidden bg-[#ECE6DA] ${!framed ? 'border border-[#1C1917]/10' : ''}`}
        style={{ aspectRatio }}
      >
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0.2, scale: 1.06, clipPath: 'inset(6% 0% 0% 0%)' }
          }
          whileInView={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] ${imageClassName}`}
            style={{ objectPosition }}
          />
        </motion.div>
      </div>
      {caption && (
        <figcaption className="pt-3 flex items-center justify-between gap-4 font-sans text-[11px] tracking-[0.16em] uppercase text-[#665E54]">
          <span className="truncate">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
