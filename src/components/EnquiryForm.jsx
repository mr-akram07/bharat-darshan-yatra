import { useState, useEffect } from 'react';
import { CheckCircle2, Send, Info, AlertCircle, Loader2 } from 'lucide-react';
import { packages } from '../data/packages';
import { heritageTours } from '../data/heritageTours';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'ed5b8bbc-f650-4c6f-87eb-231fe06bd5e7';

function normalizeIndianPhone(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export default function EnquiryForm({
  preselectedYatra = '',
  preselectedDateNote = '',
  showYatraSelect = true,
  compact = false
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    yatra: preselectedYatra || packages[0]?.title || '',
    travelDate: '',
    persons: preselectedDateNote.includes('GROUP15') ? '6' : '2',
    message: preselectedDateNote || ''
  });

  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      yatra: preselectedYatra || prev.yatra,
      persons: preselectedDateNote.includes('GROUP15') ? '6' : prev.persons,
      message: preselectedDateNote || prev.message
    }));
  }, [preselectedYatra, preselectedDateNote]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const normalizedPhone = normalizeIndianPhone(formData.phone);
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone =
        'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (showYatraSelect && !formData.yatra) {
      nextErrors.yatra = 'Please select a yatra or heritage tour.';
    }

    if (!formData.travelDate) {
      nextErrors.travelDate = 'Please select a preferred travel date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(formData.travelDate);
      if (Number.isNaN(chosen.getTime()) || chosen < today) {
        nextErrors.travelDate = 'Travel date cannot be in the past.';
      }
    }

    const numPersons = Number(formData.persons);
    if (!numPersons || numPersons < 1 || numPersons > 50) {
      nextErrors.persons = 'Please specify between 1 and 50 travelers.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    const accessKey = WEB3FORMS_ACCESS_KEY.trim();
    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setSubmitError(
        'Web3Forms access key is not configured yet. Please add VITE_WEB3FORMS_ACCESS_KEY to your .env file (or Vercel Environment Variables) to send live enquiries.'
      );
      return;
    }

    const selectedYatra = formData.yatra || preselectedYatra || 'General Yatra Enquiry';
    const formType = showYatraSelect ? 'Contact Enquiry Form' : 'Package Booking Form';

    setIsSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New ${formType}: ${selectedYatra} — ${formData.fullName.trim()}`,
          from_name: 'Bharat Darshan Yatra Website',
          form_type: formType,
          name: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          replyto: formData.email.trim(),
          yatra: selectedYatra,
          travel_date: formData.travelDate,
          persons: String(formData.persons),
          message: formData.message.trim() || 'No additional notes provided.',
          botcheck
        })
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to submit enquiry via Web3Forms. Please try again.'
        );
      }

      setSubmittedRecord({ ...formData, yatra: selectedYatra });
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        yatra: preselectedYatra || packages[0]?.title || '',
        travelDate: '',
        persons: '2',
        message: ''
      });
      setBotcheck(false);
    } catch (error) {
      setSubmitError(
        error?.message ||
          'Network error while connecting to Web3Forms. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedRecord) {
    return (
      <div className="form-success-box" role="status" aria-live="polite">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.65rem' }}>
          <CheckCircle2 size={24} />
          <h4 style={{ color: '#166534', fontSize: '1.15rem' }}>
            Enquiry Submitted Successfully
          </h4>
        </div>
        <p style={{ fontSize: '0.92rem', marginBottom: '0.75rem' }}>
          Thank you for your interest, <strong>{submittedRecord.fullName}</strong>! Your enquiry
          for <strong>{submittedRecord.yatra || preselectedYatra}</strong> ({submittedRecord.persons}{' '}
          {Number(submittedRecord.persons) === 1 ? 'person' : 'persons'}, preferred date:{' '}
          {submittedRecord.travelDate}) has been sent via Web3Forms. Our yatra desk will review
          your request and get back to you shortly.
        </p>
        <p style={{ fontSize: '0.82rem', marginBottom: '1rem', opacity: 0.9 }}>
          Note: Submitting an enquiry initiates our travel coordination process—no online payment or
          automatic booking confirmation happens on this website.
        </p>
        <button
          type="button"
          className="btn btn-maroon btn-sm"
          onClick={() => setSubmittedRecord(null)}
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        aria-hidden="true"
        style={{ display: 'none' }}
      />

      {submitError && (
        <div className="form-error-box" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{submitError}</span>
        </div>
      )}
      <div className={`enquiry-form-grid ${compact ? 'compact' : ''}`}>
        <div className="field-group">
          <label htmlFor={`fullName-${compact ? 'c' : 'f'}`} className="field-label">
            Full Name *
          </label>
          <input
            id={`fullName-${compact ? 'c' : 'f'}`}
            name="fullName"
            type="text"
            className="field-control"
            placeholder="e.g., Rajesh Kumar Verma"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <span className="form-error">{errors.fullName}</span>}
        </div>

        <div className="field-group">
          <label htmlFor={`phone-${compact ? 'c' : 'f'}`} className="field-label">
            Indian Mobile Number *
          </label>
          <input
            id={`phone-${compact ? 'c' : 'f'}`}
            name="phone"
            type="tel"
            className="field-control"
            placeholder="e.g., 9876543210"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <div className="field-group">
          <label htmlFor={`email-${compact ? 'c' : 'f'}`} className="field-label">
            Email Address *
          </label>
          <input
            id={`email-${compact ? 'c' : 'f'}`}
            name="email"
            type="email"
            className="field-control"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        {showYatraSelect && (
          <div className="field-group">
            <label htmlFor={`yatra-${compact ? 'c' : 'f'}`} className="field-label">
              Select Yatra / Tour *
            </label>
            <select
              id={`yatra-${compact ? 'c' : 'f'}`}
              name="yatra"
              className="field-control"
              value={formData.yatra}
              onChange={handleChange}
            >
              {packages.map((pkg) => (
                <option key={pkg.id} value={pkg.title}>
                  {pkg.title} ({pkg.duration} – ₹{pkg.startingPrice.toLocaleString('en-IN')})
                </option>
              ))}
              {heritageTours.map((tour) => (
                <option key={tour.id} value={tour.title}>
                  Heritage: {tour.title} ({tour.duration} – ₹{tour.startingPrice.toLocaleString('en-IN')})
                </option>
              ))}
              <option value="Custom Family Pilgrimage">Custom Family Pilgrimage</option>
            </select>
            {errors.yatra && <span className="form-error">{errors.yatra}</span>}
          </div>
        )}

        <div className="field-group">
          <label htmlFor={`travelDate-${compact ? 'c' : 'f'}`} className="field-label">
            Preferred Travel Date *
          </label>
          <input
            id={`travelDate-${compact ? 'c' : 'f'}`}
            name="travelDate"
            type="date"
            className="field-control"
            value={formData.travelDate}
            onChange={handleChange}
          />
          {errors.travelDate && <span className="form-error">{errors.travelDate}</span>}
        </div>

        <div className="field-group">
          <label htmlFor={`persons-${compact ? 'c' : 'f'}`} className="field-label">
            Number of Persons *
          </label>
          <input
            id={`persons-${compact ? 'c' : 'f'}`}
            name="persons"
            type="number"
            min="1"
            max="50"
            className="field-control"
            value={formData.persons}
            onChange={handleChange}
          />
          {errors.persons && <span className="form-error">{errors.persons}</span>}
        </div>
      </div>

      <div className="field-group" style={{ marginTop: '1rem' }}>
        <label htmlFor={`message-${compact ? 'c' : 'f'}`} className="field-label">
          Special Requests / Senior Citizen Notes
        </label>
        <textarea
          id={`message-${compact ? 'c' : 'f'}`}
          name="message"
          className="field-control"
          placeholder="Mention departure city, senior citizen assistance, helicopter/palki preference, or coupon code..."
          value={formData.message}
          onChange={handleChange}
        />
      </div>

      <p
        style={{
          fontSize: '0.78rem',
          color: '#5C4B3B',
          marginTop: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem'
        }}
      >
        <Info size={14} style={{ flexShrink: 0, color: '#D97706' }} />
        <span>
          Enquiries are delivered securely via Web3Forms. No payment or automatic booking happens
          here.
        </span>
      </p>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={isSubmitting}
        style={{ width: '100%', marginTop: '1rem' }}
      >
        {isSubmitting ? <Loader2 size={16} className="spin-icon" /> : <Send size={16} />}
        {isSubmitting ? 'Sending Enquiry...' : 'Submit Yatra Enquiry'}
      </button>
    </form>
  );
}
