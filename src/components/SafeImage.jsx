import { useState, useEffect, useRef } from 'react';

export default function SafeImage({
  src,
  alt,
  className = '',
  fallback = '/fallback-destination.svg',
  loading = 'lazy',
  showLoader = false,
  onLoadStatusChange,
  ...rest
}) {
  const [imgSrc, setImgSrc] = useState(src || fallback);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const nextSrc = src || fallback;
    setImgSrc(nextSrc);

    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setLoaded(true);
      onLoadStatusChange?.(true);
    } else {
      setLoaded(false);
      onLoadStatusChange?.(false);
    }
  }, [src, fallback]);

  const handleLoad = () => {
    setLoaded(true);
    onLoadStatusChange?.(true);
  };

  const handleError = () => {
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    } else {
      setLoaded(true);
      onLoadStatusChange?.(true);
    }
  };

  const stateClass = showLoader
    ? loaded
      ? 'img-fade-in loaded'
      : 'img-fade-in loading'
    : '';

  const combinedClass = [className, stateClass].filter(Boolean).join(' ');

  return (
    <img
      ref={imgRef}
      src={imgSrc}
      alt={alt || 'Bharat Darshan Yatra sacred destination'}
      className={combinedClass}
      loading={loading}
      onLoad={handleLoad}
      onError={handleError}
      {...rest}
    />
  );
}
