import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import SafeImage from './SafeImage';

export default function Lightbox({
  images = [],
  currentIndex = -1,
  onClose,
  onPrev,
  onNext
}) {
  const isOpen = currentIndex >= 0 && currentIndex < images.length;
  const activeItem = isOpen ? images[currentIndex] : null;
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (activeItem?.image) {
      setImageLoaded(false);
    }
  }, [activeItem?.image]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close"
          aria-label="Close gallery lightbox"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="lightbox-media">
          {!imageLoaded && (
            <div className="lightbox-loader" aria-label="Loading image">
              <span className="lightbox-spinner" />
            </div>
          )}
          <SafeImage
            src={activeItem.image}
            alt={activeItem.title}
            loading="eager"
            showLoader
            onLoadStatusChange={setImageLoaded}
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav-btn lightbox-prev"
                aria-label="Previous image"
                onClick={onPrev}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="lightbox-nav-btn lightbox-next"
                aria-label="Next image"
                onClick={onNext}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>

        <div className="lightbox-footer">
          <div>
            <h3 style={{ color: '#FFF8EC', fontSize: '1.1rem' }}>{activeItem.title}</h3>
            {activeItem.location && (
              <span
                style={{
                  fontSize: '0.82rem',
                  color: '#DFBD72',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <MapPin size={13} />
                {activeItem.location}
              </span>
            )}
          </div>
          <span style={{ fontSize: '0.82rem', color: 'rgba(255,248,236,0.72)' }}>
            {currentIndex + 1} / {images.length} • Use Arrow keys or Esc
          </span>
        </div>
      </div>
    </div>
  );
}
