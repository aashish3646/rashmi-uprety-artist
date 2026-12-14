function toSortedList(globResult: Record<string, string>): string[] {
  return Object.entries(globResult)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, src]) => src);
}

export const GLAMOUR_PHOTOS = toSortedList(
  import.meta.glob('../assets/Glamour/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const NEW_GLAMOUR_PHOTOS = toSortedList(
  import.meta.glob('../assets/new glamour/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const ALL_GLAMOUR_PHOTOS = [...NEW_GLAMOUR_PHOTOS, ...GLAMOUR_PHOTOS];

export const JAYAMAYA_PHOTOS = toSortedList(
  import.meta.glob('../assets/Jaymaya afu matrai likhapani aai pugi/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const LONG_TIME_NO_SEE_PHOTOS = toSortedList(
  import.meta.glob('../assets/Long time no see/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const PRATYANCHA_PHOTOS = toSortedList(
  import.meta.glob('../assets/Natak pratyancha/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const AAYOJANA_PHOTOS = toSortedList(
  import.meta.glob('../assets/aayojana/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const EK_BOLI_PHOTOS = toSortedList(
  import.meta.glob('../assets/eak boli eak bachan/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const YELLOW_COMEDY_PHOTOS = toSortedList(
  import.meta.glob('../assets/yellow comedy/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const STREET_PLAY_PHOTOS = toSortedList(
  import.meta.glob('../assets/street play/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const CERTIFICATE_PHOTOS = toSortedList(
  import.meta.glob('../assets/certificates/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const WORKSHOP_PHOTOS = toSortedList(
  import.meta.glob('../assets/workshop/**/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const BADAR_KO_JUTTI_PHOTOS = toSortedList(
  import.meta.glob('../assets/Badar ko jutti/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const CLASSICAL_DANCE_PHOTOS = toSortedList(
  import.meta.glob('../assets/Classical dance/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const MANCHINTE_PHIRANTE_PHOTOS = toSortedList(
  import.meta.glob('../assets/मनचिन्ते फिरन्ते/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const LAU_AAYO_TAJA_KHABAR_PHOTOS = toSortedList(
  import.meta.glob('../assets/लौ आयो ताजा खबर/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const TYAAG_BTS_PHOTOS = toSortedList(
  import.meta.glob('../assets/BTS from the musical film”TYAAG”/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const PHOTO_SHOOT_PHOTOS = toSortedList(
  import.meta.glob('../assets/Photo shoot/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const THE_MAZE_PHOTOS = toSortedList(
  import.meta.glob('../assets/The MAze Street Play/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const SAKAS_PREMIER_PHOTOS = toSortedList(
  import.meta.glob('../assets/premier of short film sakas/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export const AICHO_PAICHO_BTS_PHOTOS = toSortedList(
  import.meta.glob('../assets/BTS from the movie "Aicho Paicho"/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

export interface MixedSlideItem {
  id: string;
  src: string;
  category: string;
  title: string;
}

// Interleaved mix of Glamour, Characters, Plays & Workshops for top autoplay
export function getMixedGallerySlides(): MixedSlideItem[] {
  const buckets: { category: string; title: string; photos: string[] }[] = [
    { category: 'Glamour', title: 'Glamour & Editorial', photos: ALL_GLAMOUR_PHOTOS },
    { category: 'Character · Play', title: 'जयमाया आफू मात्रै लिखापानी आइपुगी', photos: JAYAMAYA_PHOTOS },
    { category: 'Character · Play', title: 'प्रत्याञ्चा — सेनापति', photos: PRATYANCHA_PHOTOS },
    { category: 'Play', title: 'Long Time No See', photos: LONG_TIME_NO_SEE_PHOTOS },
    { category: 'Play', title: 'आयोजना नम्बर १६०', photos: AAYOJANA_PHOTOS },
    { category: 'Folk Play', title: 'एक बोली एक दाम', photos: EK_BOLI_PHOTOS },
    { category: 'Solo Play', title: 'Yellow Comedy', photos: YELLOW_COMEDY_PHOTOS },
    { category: 'Street Drama', title: 'सडक नाटक', photos: STREET_PLAY_PHOTOS },
    { category: 'Street Play', title: 'बादरको जुक्ति', photos: BADAR_KO_JUTTI_PHOTOS },
    { category: 'Play', title: 'मनचिन्ते फिरन्ते', photos: MANCHINTE_PHIRANTE_PHOTOS },
    { category: 'Play', title: 'लौ आयो ताजा खबर', photos: LAU_AAYO_TAJA_KHABAR_PHOTOS },
    { category: 'Classical Dance', title: 'Classical Dance', photos: CLASSICAL_DANCE_PHOTOS },
    { category: 'Musical Film BTS', title: 'TYAAG — Musical Film BTS', photos: TYAAG_BTS_PHOTOS },
    { category: 'Photo Shoot', title: 'Studio & Outdoor Photo Shoot', photos: PHOTO_SHOOT_PHOTOS },
    { category: 'Street Play', title: 'The Maze — Street Play', photos: THE_MAZE_PHOTOS },
    { category: 'Short Film', title: 'Sakas — Short Film Premiere', photos: SAKAS_PREMIER_PHOTOS },
    { category: 'Film BTS', title: 'Aicho Paicho — Movie BTS', photos: AICHO_PAICHO_BTS_PHOTOS },
    { category: 'Workshop', title: 'Filmmaking & Theatre Workshops', photos: WORKSHOP_PHOTOS },
  ];

  const mixed: MixedSlideItem[] = [];
  const maxRounds = 3;
  for (let r = 0; r < maxRounds; r++) {
    for (const b of buckets) {
      const src = b.photos[r];
      if (src) {
        mixed.push({
          id: `mix-${b.title}-${r}`,
          src,
          category: b.category,
          title: b.title,
        });
      }
    }
  }
  return mixed;
}
