export default function Reports() {
  return (
    <section className="reports-page">
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p className="subtitle">View and analyze business reports</p>
        </div>
      </div>

      <div className="empty-state" style={{ padding: '60px 20px' }}>
        <i className="ph ph-file-text" style={{ fontSize: '64px', color: '#d1d5db', marginBottom: '16px' }}></i>
        <h3 style={{ margin: '0 0 8px 0', color: '#6b7280' }}>Reports Coming Soon</h3>
        <p style={{ margin: 0, color: '#9ca3af' }}>Advanced reporting features will be available here</p>
      </div>
    </section>
  );
}
