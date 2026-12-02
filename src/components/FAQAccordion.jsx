import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQAccordion({ items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  if (!items.length) return null;

  return (
    <div className="accordion-list">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className={`accordion-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              {isOpen ? (
                <ChevronUp size={18} style={{ flexShrink: 0, color: '#641E16' }} />
              ) : (
                <ChevronDown size={18} style={{ flexShrink: 0, color: '#641E16' }} />
              )}
            </button>
            {isOpen && (
              <div className="accordion-body">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
