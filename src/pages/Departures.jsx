import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Compass, Search, RotateCcw, Info } from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { departures } from '../data/departures';
import Hero from '../components/Hero';
import DepartureTable from '../components/DepartureTable';

export default function Departures() {
  usePageMeta(
    'Group Departures',
    'View upcoming fixed group departure dates, available seats, and indicative yatra pricing across India.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [monthFilter, setMonthFilter] = useState(searchParams.get('month') || '');
  const [typeFilter, setTypeFilter] = useState('');
  const [destinationSearch, setDestinationSearch] = useState('');

  const months = useMemo(
    () => Array.from(new Set(departures.map((d) => d.month))),
    []
  );
  const categories = useMemo(
    () => Array.from(new Set(departures.map((d) => d.category))),
    []
  );

  const filteredDepartures = useMemo(() => {
    const q = destinationSearch.trim().toLowerCase();
    return departures.filter((dep) => {
      const matchesMonth = !monthFilter || dep.month === monthFilter;
      const matchesType = !typeFilter || dep.category === typeFilter;
      const matchesQuery =
        !q ||
        dep.yatraName.toLowerCase().includes(q) ||
        dep.category.toLowerCase().includes(q);
      return matchesMonth && matchesType && matchesQuery;
    });
  }, [monthFilter, typeFilter, destinationSearch]);

  const clearFilters = () => {
    setMonthFilter('');
    setTypeFilter('');
    setDestinationSearch('');
    setSearchParams({});
  };

  return (
    <>
      <Hero
        compact
        image="https://images.pexels.com/photos/19041828/pexels-photo-19041828/free-photo-of-village-by-river.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Himalayan river valley along yatra route"
        eyebrow="Scheduled Group Batches"
        title="Upcoming Group Departures"
        subtitle="Travel alongside fellow yatris with pre-planned coordinators, fixed seasonal dates, and family-friendly pacing."
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} style={{ color: '#D97706', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Illustrative Demo Schedule:</strong> All departure dates, seat counts, and
              statuses shown below are illustrative demo data for demonstration purposes. Clicking{' '}
              <em>Booking Enquiry</em> opens our contact form prefilled with your selected batch.
            </div>
          </div>

          <div className="filter-panel">
            <div className="filter-grid departures-filter-grid">
              <div className="field-group">
                <label htmlFor="dep-search" className="field-label">
                  <Search size={14} /> Destination / Yatra
                </label>
                <input
                  id="dep-search"
                  type="search"
                  className="field-control"
                  placeholder="Search Char Dham, Tirupati, Varanasi..."
                  value={destinationSearch}
                  onChange={(e) => setDestinationSearch(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="dep-month" className="field-label">
                  <Calendar size={14} /> Departure Month
                </label>
                <select
                  id="dep-month"
                  className="field-control"
                  value={monthFilter}
                  onChange={(e) => setMonthFilter(e.target.value)}
                >
                  <option value="">All Months (2027)</option>
                  {months.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="dep-type" className="field-label">
                  <Compass size={14} /> Yatra Type
                </label>
                <select
                  id="dep-type"
                  className="field-control"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="">All Yatra Types</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-outline-maroon"
                onClick={clearFilters}
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>
          </div>

          <p style={{ marginBottom: '1.25rem', color: '#5C4B3B', fontSize: '0.92rem' }}>
            Showing <strong>{filteredDepartures.length}</strong> scheduled departures
          </p>

          <DepartureTable departures={filteredDepartures} />
        </div>
      </section>
    </>
  );
}
