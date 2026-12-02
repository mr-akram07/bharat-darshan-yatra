import { Star } from 'lucide-react';
import SafeImage from './SafeImage';

export default function TestimonialCard({ testimonial }) {
  if (!testimonial) return null;

  return (
    <article className="testimonial-card">
      <div className="testimonial-stars" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={16}
            fill={index < testimonial.rating ? '#D97706' : 'none'}
            color="#D97706"
          />
        ))}
      </div>

      <p className="testimonial-quote">&ldquo;{testimonial.review}&rdquo;</p>

      <div className="testimonial-author">
        <SafeImage
          src={testimonial.photo}
          alt={testimonial.name}
          fallback="/fallback-avatar.svg"
          className="testimonial-avatar"
        />
        <div>
          <h4>{testimonial.name}</h4>
          <p className="testimonial-meta">
            {testimonial.city} • {testimonial.yatraName}
          </p>
        </div>
      </div>
    </article>
  );
}
