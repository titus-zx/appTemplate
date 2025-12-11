import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => api.getDashboardStats(),
  });

  if (isLoading) {
    return (
      <section className="dashboard">
        <div className="loading">Loading dashboard data...</div>
      </section>
    );
  }

  const statusColors: Record<string, string> = {
    Pending: '#f59e0b',
    Processing: '#3b82f6',
    Shipped: '#8b5cf6',
    Delivered: '#10b981',
    Cancelled: '#ef4444',
  };

  return (
    <section className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="subtitle">Overview of your business metrics</p>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon" style={{ backgroundColor: '#dbeafe' }}>
            <i className="ph ph-shopping-cart" style={{ color: '#3b82f6' }}></i>
          </div>
          <div className="kpi-content">
            <h3>Total Orders</h3>
            <p className="kpi-value">{stats?.totalOrders || 0}</p>
            <span className="kpi-label">All time orders</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ backgroundColor: '#dcfce7' }}>
            <i className="ph ph-currency-dollar" style={{ color: '#10b981' }}></i>
          </div>
          <div className="kpi-content">
            <h3>Total Revenue</h3>
            <p className="kpi-value">${stats?.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}</p>
            <span className="kpi-label">Total sales revenue</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ backgroundColor: '#fef3c7' }}>
            <i className="ph ph-users" style={{ color: '#f59e0b' }}></i>
          </div>
          <div className="kpi-content">
            <h3>Active Customers</h3>
            <p className="kpi-value">{stats?.activeCustomers || 0}</p>
            <span className="kpi-label">Registered customers</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ backgroundColor: '#fce7f3' }}>
            <i className="ph ph-clock" style={{ color: '#ec4899' }}></i>
          </div>
          <div className="kpi-content">
            <h3>Pending Orders</h3>
            <p className="kpi-value">{stats?.pendingOrders || 0}</p>
            <span className="kpi-label">Awaiting processing</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Orders by Status */}
        <div className="chart-card">
          <h3>Orders by Status</h3>
          <div className="chart-content">
            {stats?.ordersByStatus && Object.keys(stats.ordersByStatus).length > 0 ? (
              <div className="status-chart">
                {Object.entries(stats.ordersByStatus).map(([status, count]) => (
                  <div key={status} className="status-bar-item">
                    <div className="status-bar-label">
                      <span className="status-name">{status}</span>
                      <span className="status-count">{count}</span>
                    </div>
                    <div className="status-bar-track">
                      <div
                        className="status-bar-fill"
                        style={{
                          width: `${(count / (stats.totalOrders || 1)) * 100}%`,
                          backgroundColor: statusColors[status] || '#6b7280',
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">No orders yet</div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="chart-card">
          <h3>Quick Stats</h3>
          <div className="chart-content">
            <div className="stats-list">
              <div className="stat-item">
                <i className="ph ph-package"></i>
                <div className="stat-info">
                  <span className="stat-label">Total Products</span>
                  <span className="stat-value">{stats?.totalProducts || 0}</span>
                </div>
              </div>
              <div className="stat-item">
                <i className="ph ph-chart-line"></i>
                <div className="stat-info">
                  <span className="stat-label">Avg Order Value</span>
                  <span className="stat-value">
                    ${stats?.totalOrders ? (stats.totalRevenue / stats.totalOrders).toFixed(2) : '0.00'}
                  </span>
                </div>
              </div>
              <div className="stat-item">
                <i className="ph ph-trend-up"></i>
                <div className="stat-info">
                  <span className="stat-label">Completion Rate</span>
                  <span className="stat-value">
                    {stats?.totalOrders
                      ? Math.round(((stats.totalOrders - stats.pendingOrders) / stats.totalOrders) * 100)
                      : 0}
                    %
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
