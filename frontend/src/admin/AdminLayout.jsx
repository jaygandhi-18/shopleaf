import React, { useContext } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const BREADCRUMBS = {
  '/admin': 'Overview',
  '/admin/orders': 'Orders',
  '/admin/products': 'Products',
  '/admin/add-product': 'Add product',
  '/admin/users': 'Users',
};

const AdminLayout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const currentCrumb = pathname.startsWith('/admin/edit-product')
    ? 'Edit product'
    : BREADCRUMBS[pathname] || 'Overview';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sl-admin-shell">
      <aside className="sl-admin-sidebar">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Link to="/admin" className="sl-admin-logo">
            <img src="/shopleaf-leaf-logo.svg" alt="Shopleaf" />
            <span className="sl-word">shopleaf</span>
            <span className="sl-admin-badge">ADMIN</span>
          </Link>

          <nav className="sl-admin-nav-group" aria-label="Workspace navigation">
            <div className="sl-admin-nav-label">WORKSPACE</div>
            <NavLink to="/admin" end className={({ isActive }) => `sl-admin-nav-link${isActive ? ' active' : ''}`}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></svg>
              Overview
            </NavLink>
            <NavLink to="/admin/orders" className={({ isActive }) => `sl-admin-nav-link${isActive ? ' active' : ''}`}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
              Orders
            </NavLink>
            <NavLink to="/admin/products" className={({ isActive }) => `sl-admin-nav-link${isActive ? ' active' : ''}`}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>
              Products
            </NavLink>
            <NavLink to="/admin/users" className={({ isActive }) => `sl-admin-nav-link${isActive ? ' active' : ''}`}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
              Users
            </NavLink>
          </nav>

          <nav className="sl-admin-nav-group" aria-label="Manage navigation">
            <div className="sl-admin-nav-label">MANAGE</div>
            <NavLink to="/admin/add-product" className={({ isActive }) => `sl-admin-nav-link${isActive ? ' active' : ''}`}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
              Add product
            </NavLink>
          </nav>
        </div>

        <Link to="/" className="sl-admin-store-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
          View storefront
        </Link>
      </aside>

      <div className="sl-admin-main">
        <header className="sl-admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
            <span style={{ color: 'var(--sl-muted)' }}>Workspace</span>
            <span style={{ color: 'var(--sl-border)' }}>/</span>
            <span style={{ fontWeight: 600, color: 'var(--sl-ink)' }}>{currentCrumb}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--sl-ink)' }}>
              {user?.name || 'Store admin'}
            </span>
            <button type="button" onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </header>

        <main className="sl-admin-content">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
