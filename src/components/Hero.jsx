import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import SafeImage from './SafeImage';

export default function Hero({
  image,
  imageAlt = 'Sacred Indian pilgrimage landscape',
  slides = null,
  autoPlayInterval = 5000,
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  compact = false,
  children
}) {
  const hasCarousel = Array.isArray(slides) && slides.length > 1;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    if (!hasCarousel) return;
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [hasCarousel, slides]);

  const prevSlide = useCallback(() => {
    if (!hasCarousel) return;
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [hasCarousel, slides]);

  useEffect(() => {
    if (!hasCarousel || isPaused) return undefined;
    const timer = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(timer);
  }, [hasCarousel, isPaused, nextSlide, autoPlayInterval]);

  const activeSlide = hasCarousel ? slides[activeIndex] : null;

  return (
    <section
      className={`hero-section ${compact ? 'compact' : ''} ${
        hasCarousel ? 'has-carousel' : ''
      }`}
      onMouseEnter={() => hasCarousel && setIsPaused(true)}
      onMouseLeave={() => hasCarousel && setIsPaused(false)}
    >
      <div className="hero-top-stage">
        <div className="hero-media-wrapper">
          {hasCarousel ? (
            <div className="hero-carousel-track" aria-hidden="true">
              {slides.map((slide, idx) => (
                <div
                  key={slide.image}
                  className={`hero-slide ${idx === activeIndex ? 'active' : ''}`}
                >
                  <SafeImage
                    src={slide.image}
                    alt={slide.alt || slide.location}
                    className="hero-bg-img"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              ))}
            </div>
          ) : (
            <SafeImage
              src={image}
              alt={imageAlt}
              className="hero-bg-img"
              loading="eager"
            />
          )}

          <div className="hero-overlay" aria-hidden="true" />
        </div>

        <div className="container hero-stage-content fade-up">
          <div className="hero-top-meta">
            {eyebrow && <span className="hero-eyebrow">{eyebrow}</span>}
            {activeSlide?.location && (
              <span className="hero-slide-badge" key={activeSlide.location}>
                <MapPin size={13} aria-hidden="true" />
                {activeSlide.location}
              </span>
            )}
          </div>

          <h1 className="hero-title">{title}</h1>
          {subtitle && <p className="hero-subtitle">{subtitle}</p>}

          {hasCarousel && (
            <div className="hero-carousel-controls">
              <div className="hero-carousel-dots" role="tablist" aria-label="Destination slides">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.location || idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show slide ${idx + 1}: ${slide.location || 'Destination'}`}
                    className={`hero-dot ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>

              <div className="hero-carousel-arrows">
                <button
                  type="button"
                  className="hero-arrow-btn"
                  aria-label="Previous destination slide"
                  onClick={prevSlide}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="hero-arrow-btn"
                  aria-label="Next destination slide"
                  onClick={nextSlide}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {(primaryCta || secondaryCta || children) && (
        <div className="hero-actions-panel">
          <div className="container">
            {(primaryCta || secondaryCta) && (
              <div className="hero-cta-group">
                {primaryCta && (
                  <Link to={primaryCta.to} className="btn btn-primary">
                    {primaryCta.label}
                  </Link>
                )}
                {secondaryCta && (
                  <Link to={secondaryCta.to} className="btn btn-outline-light">
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}

            {children}
          </div>
        </div>
      )}
    </section>
  );
}
