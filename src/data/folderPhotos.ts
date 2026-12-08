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
