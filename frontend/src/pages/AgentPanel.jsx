export default function AgentPanel() {
  return (
    <main className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Delivery Agent Panel</h1>
          <p className="page-subtitle">
            Manage regional hub availability and parcel delivery progress.
          </p>
        </div>
      </div>

      <section className="card">
        <h2 style={{ marginTop: 0, marginBottom: '0.5rem', fontSize: '1.15rem', color: 'var(--color-navy)' }}>
          Parcel Status Updates
        </h2>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          Status update controls for transitioning parcels through booked,
          in-transit, out-for-delivery, and delivered stages will appear here.
        </p>
      </section>
    </main>
  );
}
