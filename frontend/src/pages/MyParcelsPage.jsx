import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import ParcelCard from '../components/ParcelCard';
import { useAuth } from '../context/AuthContext';

const STATUS_OPTIONS = [
  'All',
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
  'cancelled',
];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    let ignore = false;

    async function fetchMyParcels() {
      setLoading(true);
      setError('');
      try {
        const res = await apiClient.get('/api/v1/parcels/my', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!ignore) {
          setParcels(res.data?.parcels || []);
        }
      } catch (err) {
        if (ignore) return;
        if (err.response?.status === 401) {
          logout();
          navigate('/', { replace: true });
          return;
        }
        setError('Unable to load your parcels. Please try again.');
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchMyParcels();
    return () => {
      ignore = true;
    };
  }, [token, logout, navigate]);

  const handleCancel = async (trackingId) => {
    setActionError('');
    try {
      const res = await apiClient.patch(
        `/api/v1/parcels/${trackingId}/cancel`,
        null,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedParcel = res.data?.parcel;
      if (updatedParcel) {
        setParcels((prev) =>
          prev.map((parcel) =>
            parcel.trackingId === updatedParcel.trackingId
              ? { ...parcel, ...updatedParcel }
              : parcel
          )
        );
      }
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setActionError(
        err.response?.data?.message || 'Unable to cancel parcel. Please try again.'
      );
    }
  };

  // Client-side status filter derived at render time without new API calls
  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((parcel) => parcel.status === statusFilter);

  const totalCount = parcels.length;
  const bookedCount = parcels.filter((p) => p.status === 'booked').length;
  const inTransitCount = parcels.filter(
    (p) => p.status === 'in-transit' || p.status === 'out-for-delivery'
  ).length;
  const deliveredCount = parcels.filter((p) => p.status === 'delivered').length;

  return (
    <main className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Parcels</h1>
          <p className="page-subtitle">
            Track your shipments, filter by delivery stage, or cancel booked parcels.
          </p>
        </div>
        <Link to="/book" className="btn btn-primary">
          + Book New Parcel
        </Link>
      </div>

      <section className="stats-grid" aria-label="Parcel summary">
        <div className="stat-card">
          <div className="stat-label">Total Parcels</div>
          <div className="stat-value">{totalCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Booked</div>
          <div className="stat-value">{bookedCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">In Transit</div>
          <div className="stat-value">{inTransitCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Delivered</div>
          <div className="stat-value">{deliveredCount}</div>
        </div>
      </section>

      <div className="filter-bar">
        <div style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
          Showing <strong>{filteredParcels.length}</strong> of{' '}
          <strong>{parcels.length}</strong> parcels
        </div>

        <div className="filter-control">
          <label className="form-label" htmlFor="status-filter" style={{ margin: 0 }}>
            Filter by Status:
          </label>
          <select
            id="status-filter"
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {actionError && (
        <div className="alert alert-error" role="alert">
          <span>{actionError}</span>
        </div>
      )}

      {loading && (
        <div className="state-box" role="status">
          <div className="spinner" />
          <h3>Loading your parcels...</h3>
          <p>Fetching your latest shipment updates.</p>
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && filteredParcels.length === 0 && (
        <div className="state-box">
          <h3>No parcels found</h3>
          <p>
            {parcels.length === 0
              ? 'You have not booked any parcels yet. Create your first shipment to track it here.'
              : `No parcels currently match the "${statusFilter}" filter.`}
          </p>
          <Link to="/book" className="btn btn-primary">
            Book a Parcel
          </Link>
        </div>
      )}

      {!loading && !error && filteredParcels.length > 0 && (
        <section className="parcels-grid" aria-label="Parcel list">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id || parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </section>
      )}
    </main>
  );
}
