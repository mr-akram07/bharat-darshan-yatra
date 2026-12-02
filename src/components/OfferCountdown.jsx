import { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

function calculateTimeLeft(targetDate) {
  const targetMs = new Date(targetDate).getTime();
  const diff = targetMs - Date.now();

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      expired: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };
  }

  return {
    expired: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

export default function OfferCountdown({ targetDate, label = 'Offer Ends In' }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate));
    const timerId = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timerId);
  }, [targetDate]);

  if (timeLeft.expired) {
    return (
      <div
        style={{
          backgroundColor: '#FEE2E2',
          color: '#991B1B',
          padding: '0.75rem 1rem',
          borderRadius: '8px',
          fontSize: '0.88rem',
          fontWeight: 600,
          margin: '0.85rem 0'
        }}
      >
        This promotional offer window has expired. Please check our current seasonal offers.
      </div>
    );
  }

  const pad = (val) => String(val).padStart(2, '0');

  return (
    <div style={{ margin: '0.85rem 0' }}>
      <p
        style={{
          fontSize: '0.78rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#641E16',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem'
        }}
      >
        <Timer size={14} /> {label}
      </p>
      <div className="countdown-grid">
        <div className="countdown-box">
          <span className="countdown-num">{pad(timeLeft.days)}</span>
          <span className="countdown-lbl">Days</span>
        </div>
        <div className="countdown-box">
          <span className="countdown-num">{pad(timeLeft.hours)}</span>
          <span className="countdown-lbl">Hours</span>
        </div>
        <div className="countdown-box">
          <span className="countdown-num">{pad(timeLeft.minutes)}</span>
          <span className="countdown-lbl">Mins</span>
        </div>
        <div className="countdown-box">
          <span className="countdown-num">{pad(timeLeft.seconds)}</span>
          <span className="countdown-lbl">Secs</span>
        </div>
      </div>
    </div>
  );
}
