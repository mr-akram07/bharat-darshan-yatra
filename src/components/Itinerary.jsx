import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function Itinerary({ items = [] }) {
  const [openDays, setOpenDays] = useState(() => (items.length > 0 ? [items[0].day] : []));

  const toggleDay = (day) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const allOpen = items.length > 0 && openDays.length === items.length;

  const toggleAll = () => {
    if (allOpen) {
      setOpenDays([]);
    } else {
      setOpenDays(items.map((item) => item.day));
    }
  };

  if (!items.length) return null;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '0.85rem'
        }}
      >
        <button
          type="button"
          className="btn btn-outline-maroon btn-sm"
          onClick={toggleAll}
        >
          {allOpen ? 'Collapse All Days' : 'Expand All Days'}
        </button>
      </div>

      <div className="accordion-list">
        {items.map((item) => {
          const isOpen = openDays.includes(item.day);
          return (
            <div key={item.day} className={`accordion-item ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleDay(item.day)}
              >
                <span style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.35rem' }}>
                  <span className="day-pill">Day {item.day}</span>
                  <span>{item.title}</span>
                </span>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {isOpen && (
                <div className="accordion-body">
                  <p>{item.description}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
