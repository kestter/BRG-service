/**
 * All site photography lives in src/assets/photos.
 * To replace a picture, overwrite the .jpg and keep its file name. The build resizes it
 * to several widths and converts it to WebP.
 */
const files = import.meta.glob('../assets/photos/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '480;960;1600;2200', format: 'webp', quality: '74', withoutEnlargement: '', as: 'img' },
});
const srcSets = import.meta.glob('../assets/photos/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '480;960;1600;2200', format: 'webp', quality: '74', withoutEnlargement: '', as: 'srcset' },
});

export function getPhoto(name) {
  const path = `../assets/photos/${name}.jpg`;
  return { ...files[path], srcSet: srcSets[path] };
}
