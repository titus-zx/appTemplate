import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';

export default function AppLayout() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState('blue');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  const toggleTheme = (newTheme: string) => {
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className={`app-layout ${sidebarOpen ? '' : 'sidebar-closed'}`}>
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <i className="ph ph-squares-four"></i>
            <span>SmartApp</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-section">
            <span className="nav-section-title">MAIN</span>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              <i className="ph ph-chart-line"></i>
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/sales" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              <i className="ph ph-shopping-cart"></i>
              <span>Sales Orders</span>
            </NavLink>
            <NavLink to="/customers" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              <i className="ph ph-users"></i>
              <span>Customers</span>
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              <i className="ph ph-package"></i>
              <span>Products</span>
            </NavLink>
            <NavLink to="/reports" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              <i className="ph ph-file-text"></i>
              <span>Reports</span>
            </NavLink>
          </div>

          <div className="nav-section">
            <span className="nav-section-title">SETTINGS</span>
            <div className="theme-selector">
              <button
                className={`theme-btn ${theme === 'blue' ? 'active' : ''}`}
                onClick={() => toggleTheme('blue')}
                style={{ backgroundColor: '#3b82f6' }}
                title="Blue Theme"
              />
              <button
                className={`theme-btn ${theme === 'green' ? 'active' : ''}`}
                onClick={() => toggleTheme('green')}
                style={{ backgroundColor: '#10b981' }}
                title="Green Theme"
              />
              <button
                className={`theme-btn ${theme === 'purple' ? 'active' : ''}`}
                onClick={() => toggleTheme('purple')}
                style={{ backgroundColor: '#8b5cf6' }}
                title="Purple Theme"
              />
            </div>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-wrapper">
        {/* Header */}
        <header className="top-header">
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <i className="ph ph-list"></i>
          </button>
          <div className="header-actions">
            <button className="btn-icon" title="Notifications">
              <i className="ph ph-bell"></i>
            </button>
            <div className="user-menu">
              <button className="user-button">
                <i className="ph ph-user-circle"></i>
                <span>Admin</span>
              </button>
              <div className="user-dropdown">
                <button onClick={handleLogout}>
                  <i className="ph ph-sign-out"></i> Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
