export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center'
}) {
  return (
    <div className={`section-heading ${align === 'center' ? 'center' : ''}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <div className="section-divider" aria-hidden="true">
        <span className="section-divider-line" />
        <span className="section-divider-diamond" />
        <span className="section-divider-line" />
      </div>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
