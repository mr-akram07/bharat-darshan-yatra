import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  ArrowRight,
  Sparkles,
  BedDouble,
  Bus,
  Utensils,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import SafeImage from './SafeImage';

const cardInclusions = [
  { label: 'Darshan', icon: Sparkles },
  { label: 'Hotel', icon: BedDouble },
  { label: 'Transport', icon: Bus },
  { label: 'Food', icon: Utensils }
];

export default function PackageCard({ pkg }) {
  const [showItinerary, setShowItinerary] = useState(false);

  if (!pkg) return null;

  return (
    <article className="package-card">
      <div className="package-card-media">
        <SafeImage src={pkg.image} alt={`${pkg.title} pilgrimage destination`} />
        <span className="package-badge-category">{pkg.category}</span>
        <span className="package-badge-duration">
          <Clock size={13} aria-hidden="true" />
          {pkg.duration}
        </span>
      </div>

        <div className="package-card-body">
        <h3 className="package-card-title">{pkg.title}</h3>
        <p className="package-card-desc">{pkg.shortDescription}</p>

        {pkg.temples?.length > 0 && (
          <ul className="package-highlights-list" aria-label="Temples covered">
            {pkg.temples.slice(0, 2).map((temple) => (
              <li key={temple} className="package-highlight-chip">
                {temple}
              </li>
            ))}
            {pkg.temples.length > 2 && (
              <li className="package-highlight-chip package-highlight-more">
                +{pkg.temples.length - 2} more
              </li>
            )}
          </ul>
        )}

        <div className="package-inclusions-row" aria-label="Package inclusions">
          {cardInclusions.map(({ label, icon: IconComp }) => (
            <span key={label} className="package-inclusion-pill">
              <IconComp size={12} aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        {pkg.itinerary?.length > 0 && (
          <div className="package-itinerary-preview">
            <button
              type="button"
              className="package-itinerary-toggle"
              aria-expanded={showItinerary}
              onClick={() => setShowItinerary((prev) => !prev)}
            >
              <span>Day-Wise Itinerary ({pkg.itinerary.length} Days)</span>
              {showItinerary ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            {showItinerary && (
              <ol className="package-itinerary-mini-list">
                {pkg.itinerary.map((step) => (
                  <li key={step.day}>
                    <strong>Day {step.day}:</strong> {step.title}
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}

        <div className="package-card-footer">
          <div>
            <span className="price-label">Starting From</span>
            <span className="price-value">
              ₹{pkg.startingPrice.toLocaleString('en-IN')}
            </span>
            {pkg.originalPrice > pkg.startingPrice && (
              <span className="price-original">
                ₹{pkg.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <Link to={`/package/${pkg.id}`} className="btn btn-maroon btn-sm">
            View Details
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
