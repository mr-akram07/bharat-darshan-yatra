import { Link } from 'react-router-dom';
import SafeImage from './SafeImage';

export default function Hero({
  image,
  imageAlt = 'Sacred Indian pilgrimage landscape',
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  compact = false,
  children
}) {
  return (
    <section className={`hero-section ${compact ? 'compact' : ''}`}>
      <SafeImage
        src={image}
        alt={imageAlt}
        className="hero-bg-img"
        loading="eager"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="container hero-content fade-up">
        {eyebrow && <span className="hero-eyebrow">{eyebrow}</span>}
        <h1 className="hero-title">{title}</h1>
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}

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
    </section>
  );
}
