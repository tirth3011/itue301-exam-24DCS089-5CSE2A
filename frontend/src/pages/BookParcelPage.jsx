import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [hubsError, setHubsError] = useState('');

  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookingResult, setBookingResult] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchHubs() {
      setHubsLoading(true);
      setHubsError('');
      try {
        const res = await apiClient.get('/api/v1/hubs');
        if (ignore) return;
        const fetchedHubs = res.data?.hubs || [];
        setHubs(fetchedHubs);
        const firstOperational = fetchedHubs.find((hub) => hub.isOperational);
        if (firstOperational) {
          setOriginHubId(firstOperational._id);
        }
      } catch {
        if (!ignore) {
          setHubsError('Unable to load dispatch hubs. Please refresh and try again.');
        }
      } finally {
        if (!ignore) {
          setHubsLoading(false);
        }
      }
    }

    fetchHubs();
    return () => {
      ignore = true;
    };
  }, []);

  // Derived during render from weightKg and serviceType (not stored in separate state)
  const numericWeight = Number(weightKg);
  const isPositiveWeight =
    weightKg !== '' && !Number.isNaN(numericWeight) && numericWeight > 0;
  const baseCharge = isPositiveWeight ? 50 + 20 * numericWeight : 0;
  const estimatedCharge = isPositiveWeight
    ? Math.round(serviceType === 'express' ? baseCharge * 1.5 : baseCharge)
    : 0;

  const selectedHub = hubs.find((hub) => hub._id === originHubId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookingResult(null);

    if (!originHubId || !selectedHub) {
      setError('Please select an origin hub.');
      return;
    }
    if (!selectedHub.isOperational) {
      setError('Selected origin hub is currently non-operational.');
      return;
    }
    if (!destinationCity.trim()) {
      setError('Destination city is required.');
      return;
    }
    if (Number.isNaN(numericWeight) || numericWeight < 0.1 || numericWeight > 30) {
      setError('Parcel weight must be between 0.1 kg and 30 kg.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiClient.post(
        '/api/v1/parcels',
        {
          originHubId,
          destinationCity: destinationCity.trim(),
          weightKg: numericWeight,
          serviceType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookingResult(res.data.parcel);
      setDestinationCity('');
      setWeightKg('1');
      setServiceType('standard');
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setError(
        err.response?.data?.message || 'Unable to book parcel. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Book a Parcel</h1>
          <p className="page-subtitle">
            Select an operational origin hub, destination city, weight, and delivery speed.
          </p>
        </div>
      </div>

      <div className="book-layout">
        <section className="card">
          {hubsError && (
            <div className="alert alert-error" role="alert">
              <span>{hubsError}</span>
            </div>
          )}

          {error && (
            <div className="alert alert-error" role="alert">
              <span>{error}</span>
            </div>
          )}

          {bookingResult && (
            <div className="alert alert-success" role="status">
              <div>
                <strong>Parcel booked successfully!</strong> Tracking ID:{' '}
                <code>{bookingResult.trackingId}</code> (Charge: ₹
                {bookingResult.charge})
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="origin-hub">
                Origin Hub
              </label>
              <select
                id="origin-hub"
                className="form-select"
                value={originHubId}
                onChange={(e) => setOriginHubId(e.target.value)}
                disabled={hubsLoading}
                required
              >
                <option value="">
                  {hubsLoading ? 'Loading hubs...' : '-- Select an origin hub --'}
                </option>
                {hubs.map((hub) => (
                  <option
                    key={hub._id}
                    value={hub._id}
                    disabled={!hub.isOperational}
                  >
                    {hub.name} ({hub.city})
                    {!hub.isOperational ? ' — Non-operational' : ''}
                  </option>
                ))}
              </select>
              <span className="form-hint">
                Non-operational hubs are disabled and cannot be selected.
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="destination-city">
                Destination City
              </label>
              <input
                id="destination-city"
                type="text"
                className="form-input"
                placeholder="e.g. Vadodara"
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="weight-kg">
                Parcel Weight (kg)
              </label>
              <input
                id="weight-kg"
                type="number"
                step="0.1"
                min="0.1"
                max="30"
                className="form-input"
                placeholder="0.1 to 30 kg"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                required
              />
              <span className="form-hint">Allowed range: 0.1 kg – 30 kg</span>
            </div>

            <div className="form-group">
              <span className="form-label">Service Type</span>
              <div className="service-options">
                <label
                  className={`service-option ${serviceType === 'standard' ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="serviceType"
                    value="standard"
                    checked={serviceType === 'standard'}
                    onChange={(e) => setServiceType(e.target.value)}
                  />
                  <span className="service-option-title">
                    <span>Standard</span>
                    <span>1x rate</span>
                  </span>
                  <span className="service-option-desc">
                    Reliable regional ground transit
                  </span>
                </label>

                <label
                  className={`service-option ${serviceType === 'express' ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="serviceType"
                    value="express"
                    checked={serviceType === 'express'}
                    onChange={(e) => setServiceType(e.target.value)}
                  />
                  <span className="service-option-title">
                    <span>Express</span>
                    <span>1.5x rate</span>
                  </span>
                  <span className="service-option-desc">
                    Priority dispatch and faster routing
                  </span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={submitting || hubsLoading}
            >
              {submitting ? 'Booking Parcel...' : 'Confirm & Book Parcel'}
            </button>
          </form>
        </section>

        <aside className="card estimate-card">
          <div className="estimate-header">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 10h20" />
            </svg>
            <h2 className="estimate-title">Fare Estimate Summary</h2>
          </div>

          <div className="estimate-rows">
            <div className="estimate-row">
              <span>Origin Hub</span>
              <strong>{selectedHub ? selectedHub.city : '—'}</strong>
            </div>
            <div className="estimate-row">
              <span>Destination</span>
              <strong>{destinationCity.trim() || '—'}</strong>
            </div>
            <div className="estimate-row">
              <span>Weight</span>
              <strong>{isPositiveWeight ? `${numericWeight} kg` : '—'}</strong>
            </div>
            <div className="estimate-row">
              <span>Service Speed</span>
              <strong style={{ textTransform: 'capitalize' }}>{serviceType}</strong>
            </div>
          </div>

          <div className="estimate-total-box">
            <span className="estimate-total-label">Estimated charge:</span>
            <span className="estimate-total-value">₹{estimatedCharge}</span>
          </div>

          <p className="form-hint" style={{ marginTop: '0.85rem', marginBottom: 0 }}>
            Formula: ₹50 base + ₹20/kg (1.5× for Express, rounded to nearest rupee).
          </p>
        </aside>
      </div>
    </main>
  );
}
