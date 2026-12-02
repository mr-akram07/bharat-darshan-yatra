import { useNavigate } from 'react-router-dom';
import { Calendar, Users, ArrowRight } from 'lucide-react';

function getStatusClass(status) {
  if (status === 'Available') return 'status-badge status-available';
  if (status === 'Filling Fast') return 'status-badge status-filling';
  return 'status-badge status-few';
}

export default function DepartureTable({ departures = [] }) {
  const navigate = useNavigate();

  const handleEnquiry = (dep) => {
    const params = new URLSearchParams({
      yatra: dep.yatraName,
      date: dep.departureDate
    });
    navigate(`/contact?${params.toString()}`);
  };

  if (!departures.length) {
    return (
      <div className="detail-card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
        <p style={{ color: '#5C4B3B' }}>
          No scheduled group departures match your selected filters. Try clearing filters or
          request a custom family departure.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Desktop Table */}
      <div className="table-wrapper">
        <table className="departure-table">
          <thead>
            <tr>
              <th>Departure Date</th>
              <th>Yatra Name</th>
              <th>Duration</th>
              <th>Available Seats</th>
              <th>Starting Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {departures.map((dep) => (
              <tr key={dep.id}>
                <td style={{ fontWeight: 600, color: '#641E16', whiteSpace: 'nowrap' }}>
                  {dep.departureDate}
                </td>
                <td>
                  <strong>{dep.yatraName}</strong>
                  <div style={{ fontSize: '0.78rem', color: '#5C4B3B' }}>{dep.category}</div>
                </td>
                <td style={{ whiteSpace: 'nowrap' }}>{dep.duration}</td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  {dep.seatsAvailable} / {dep.totalSeats} seats
                </td>
                <td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                  ₹{dep.price.toLocaleString('en-IN')}
                </td>
                <td>
                  <span className={getStatusClass(dep.status)}>{dep.status}</span>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleEnquiry(dep)}
                  >
                    Booking Enquiry
                    <ArrowRight size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="departure-cards-mobile">
        {departures.map((dep) => (
          <article key={dep.id} className="departure-mobile-card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.65rem'
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#641E16'
                }}
              >
                <Calendar size={14} />
                {dep.departureDate}
              </span>
              <span className={getStatusClass(dep.status)}>{dep.status}</span>
            </div>

            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>{dep.yatraName}</h3>
            <p style={{ fontSize: '0.82rem', color: '#5C4B3B', marginBottom: '0.75rem' }}>
              {dep.duration} • {dep.category}
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '0.75rem',
                borderTop: '1px solid #E5D6BF',
                gap: '0.75rem',
                flexWrap: 'wrap'
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', color: '#5C4B3B', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Users size={13} /> {dep.seatsAvailable} seats left
                </div>
                <strong style={{ fontSize: '1.1rem', color: '#641E16' }}>
                  ₹{dep.price.toLocaleString('en-IN')}
                </strong>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => handleEnquiry(dep)}
              >
                Booking Enquiry
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
