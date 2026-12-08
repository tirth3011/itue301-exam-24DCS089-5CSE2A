const STATUS_COLOR_MAP = {
  booked: {
    backgroundColor: '#eff6ff',
    color: '#1d4ed8',
    borderColor: '#bfdbfe',
  },
  'in-transit': {
    backgroundColor: '#fff7ed',
    color: '#c2410c',
    borderColor: '#fed7aa',
  },
  'out-for-delivery': {
    backgroundColor: '#faf5ff',
    color: '#7e22ce',
    borderColor: '#e9d5ff',
  },
  delivered: {
    backgroundColor: '#f0fdf4',
    color: '#15803d',
    borderColor: '#bbf7d0',
  },
  cancelled: {
    backgroundColor: '#f1f5f9',
    color: '#475569',
    borderColor: '#cbd5e1',
  },
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeStyle = STATUS_COLOR_MAP[status] || STATUS_COLOR_MAP.cancelled;

  return (
    <article className="parcel-card">
      <div className="parcel-card-top">
        <div>
          <div className="parcel-tracking-label">Tracking ID</div>
          <div className="parcel-tracking-id">{trackingId}</div>
        </div>

        <div className="parcel-badges">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span className="status-pill" style={badgeStyle}>
            {status}
          </span>
        </div>
      </div>

      <div className="parcel-details">
        <div>
          <div className="parcel-field-label">Destination</div>
          <div className="parcel-field-value">{destinationCity}</div>
        </div>
        <div>
          <div className="parcel-field-label">Weight</div>
          <div className="parcel-field-value">{weightKg} kg</div>
        </div>
        <div>
          <div className="parcel-field-label">Service Type</div>
          <div className="parcel-field-value" style={{ textTransform: 'capitalize' }}>
            {serviceType}
          </div>
        </div>
        <div>
          <div className="parcel-field-label">Status</div>
          <div className="parcel-field-value" style={{ textTransform: 'capitalize' }}>
            {status}
          </div>
        </div>
      </div>

      <div className="parcel-card-footer">
        <div>
          <div className="parcel-field-label">Shipping Charge</div>
          <div className="parcel-charge">₹{charge}</div>
        </div>

        {status === 'booked' && (
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => onCancel && onCancel(trackingId)}
          >
            Cancel
          </button>
        )}
      </div>
    </article>
  );
}
