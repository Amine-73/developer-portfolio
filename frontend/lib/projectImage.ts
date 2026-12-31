// Large PNG screenshots that also have a lighter .webp copy in /public.
const webpImages = new Set([
  "/projects/images/BergerMenu.png",
  "/projects/images/FitnessImage.png",
  "/projects/images/Screen.png",
  "/projects/images/Travel.png",
]);

export function projectImage(url: string): string {
  return webpImages.has(url) ? url.replace(/\.png$/, ".webp") : url;
}
