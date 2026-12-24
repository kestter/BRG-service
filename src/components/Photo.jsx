import { getPhoto } from '../config/photos';

/** Responsive image from src/assets/photos, referenced by file name. */
export default function Photo({ name, alt = '', sizes = '100vw', priority = false, className }) {
  const { src, srcSet, w, h } = getPhoto(name);
  return (
    <img
      className={className}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
