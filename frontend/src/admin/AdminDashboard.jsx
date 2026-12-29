/* ==================== OLD CODE (COMMENTED OUT) ====================
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchStats = async () => {
      try {
        const res = await fetch('/api/analytics', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setStats(data);
        } else {
          if (res.status === 401) {
            navigate('/login');
          }
          setStats({ totalOrders: 0, totalProducts: 0, totalUsers: 0, totalRevenue: 0 });
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchStats();
  }, [user, navigate]);

  const cardStyle = {
    padding: '25px',
    background: '#18181b',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '10px'
  };

  const numberStyle = {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#f97316'
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '5px' }}>
        <img src="/ShopNestLogo.png" alt="Logo" style={{ height: '40px', width: '40px', borderRadius: '8px', objectFit: 'cover', filter: 'drop-shadow(0 0px 10px rgba(249, 115, 22, 0.3))' }} />
        <h2 style={{ margin: 0 }}>Admin Dashboard</h2>
      </div>
      <p style={{ color: '#a1a1aa', marginBottom: '30px', fontSize: '1.1rem' }}>Welcome back, <span style={{color: '#fff'}}>{user?.name}</span></p>
      
      {stats ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div style={cardStyle}>
            <h4 style={{ color: '#a1a1aa', fontSize: '1rem' }}>Total Orders</h4>
            <div style={numberStyle}>{stats.totalOrders}</div>
          </div>
          <div style={cardStyle}>
            <h4 style={{ color: '#a1a1aa', fontSize: '1rem' }}>Total Products</h4>
            <div style={numberStyle}>{stats.totalProducts}</div>
          </div>
          <div style={cardStyle}>
            <h4 style={{ color: '#a1a1aa', fontSize: '1rem' }}>Total Users</h4>
            <div style={numberStyle}>{stats.totalUsers}</div>
          </div>
          <div style={cardStyle}>
            <h4 style={{ color: '#a1a1aa', fontSize: '1rem' }}>Total Revenue</h4>
            <div style={numberStyle}>₹{stats.totalRevenue.toFixed(2)}</div>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', margin: '50px 0', color: '#f97316' }}>Loading metrics...</div>
      )}

      <div style={{ marginTop: '40px', padding: '30px', background: '#18181b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <h3 style={{ marginBottom: '25px', color: '#f97316' }}>Administrative Controls</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => navigate('/admin/add-product')}>+ Add Product</button>
          <button className="btn" onClick={() => navigate('/admin/products')} style={{ background: '#3f3f46' }}>📦 Manage Products</button>
          <button className="btn" onClick={() => navigate('/admin/orders')} style={{ background: '#3f3f46' }}>🚚 Manage Orders</button>
          <button className="btn" onClick={() => navigate('/admin/users')} style={{ background: '#3f3f46' }}>👥 Users Directory</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
==================== END OLD CODE ==================== */

import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const headers = { Authorization: `Bearer ${user.token}` };

    const fetchDashboard = async () => {
      try {
        const [statsRes, ordersRes, productsRes] = await Promise.all([
          fetch('/api/analytics', { headers }),
          fetch('/api/orders', { headers }),
          fetch('/api/products'),
        ]);

        if (statsRes.ok) {
          setStats(await statsRes.json());
        } else {
          if (statsRes.status === 401) navigate('/login');
          setStats({ totalOrders: 0, totalProducts: 0, totalUsers: 0, totalRevenue: 0 });
        }

        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          setRecentOrders(Array.isArray(ordersData) ? ordersData.slice(0, 5) : []);
        }
        if (productsRes.ok) {
          const productsData = await productsRes.json();
          setProducts(Array.isArray(productsData) ? productsData : []);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchDashboard();
  }, [user, navigate]);

  // Compute category breakdown from real products (keeps live backend wiring)
  const categoryCounts = products.reduce((acc, p) => {
    const key = p.category || 'Other';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  const totalProdCount = products.length || 1;
  const categoryRows = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([label, count]) => ({ label, pct: Math.round((count / totalProdCount) * 100) }));

  const lowStockCount = products.filter((p) => Number(p.stock) <= 5).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Page Heading */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '14px' }}>
        <div>
          <span className="sl-eyebrow">STORE PERFORMANCE</span>
          <h1 style={{ fontSize: '29px', fontWeight: 600, marginTop: '4px', color: 'var(--sl-ink)' }}>Overview</h1>
          <p style={{ fontSize: '13px', color: 'var(--sl-muted)', marginTop: '4px' }}>
            Welcome back, {user?.name || 'admin'}. Track sales, orders, and inventory across your store.
          </p>
        </div>
        <button className="btn" onClick={() => navigate('/admin/add-product')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          Add product
        </button>
      </div>

      {/* KPI Cards */}
      {stats ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          <div className="sl-admin-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '144px', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--sl-muted)' }}>Total revenue</span>
              <span className="sl-icon-box" style={{ width: '27px', height: '27px', borderRadius: '6px' }}>₹</span>
            </div>
            <div className="tabular-nums" style={{ fontSize: '27px', fontWeight: 600, color: 'var(--sl-ink)' }}>
              ₹{Number(stats.totalRevenue || 0).toFixed(2)}
            </div>
            <span className="sl-pill sl-pill--success" style={{ width: 'fit-content' }}>Live total</span>
          </div>

          <div className="sl-admin-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '144px', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--sl-muted)' }}>Orders</span>
              <span className="sl-icon-box" style={{ width: '27px', height: '27px', borderRadius: '6px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /></svg>
              </span>
            </div>
            <div className="tabular-nums" style={{ fontSize: '27px', fontWeight: 600, color: 'var(--sl-ink)' }}>
              {stats.totalOrders}
            </div>
            <Link to="/admin/orders" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--sl-forest)' }}>Manage orders →</Link>
          </div>

          <div className="sl-admin-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '144px', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--sl-muted)' }}>Products</span>
              <span className="sl-icon-box" style={{ width: '27px', height: '27px', borderRadius: '6px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>
              </span>
            </div>
            <div className="tabular-nums" style={{ fontSize: '27px', fontWeight: 600, color: 'var(--sl-ink)' }}>
              {stats.totalProducts}
            </div>
            <span className={`sl-pill ${lowStockCount > 0 ? 'sl-pill--warning' : 'sl-pill--success'}`} style={{ width: 'fit-content' }}>
              {lowStockCount > 0 ? `${lowStockCount} low stock` : 'Stock healthy'}
            </span>
          </div>

          <div className="sl-admin-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '144px', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--sl-muted)' }}>Users</span>
              <span className="sl-icon-box" style={{ width: '27px', height: '27px', borderRadius: '6px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="7" r="4" /><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /></svg>
              </span>
            </div>
            <div className="tabular-nums" style={{ fontSize: '27px', fontWeight: 600, color: 'var(--sl-ink)' }}>
              {stats.totalUsers}
            </div>
            <Link to="/admin/users" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--sl-forest)' }}>View directory →</Link>
          </div>
        </div>
      ) : (
        <div className="sl-admin-card" style={{ padding: '32px', textAlign: 'center', color: 'var(--sl-muted)' }}>
          Loading metrics...
        </div>
      )}

      {/* Reporting Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
        <div className="sl-admin-card" style={{ padding: '18px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '2px' }}>Sales trend</h3>
          <p style={{ fontSize: '12px', color: 'var(--sl-muted)', marginBottom: '16px' }}>
            Storefront revenue snapshot
          </p>
          <svg viewBox="0 0 560 150" style={{ width: '100%', height: '160px', display: 'block' }} aria-label="Sales trend chart">
            <defs>
              <linearGradient id="slArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#183a2b" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#183a2b" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            {[20, 60, 100, 136].map((y) => (
              <line key={y} x1="0" y1={y} x2="560" y2={y} stroke="#e8ebe5" strokeWidth="1" />
            ))}
            <path d="M0,118 C80,104 140,88 210,92 C280,96 340,62 420,56 C480,52 520,38 560,28 L560,136 L0,136 Z" fill="url(#slArea)" />
            <path d="M0,118 C80,104 140,88 210,92 C280,96 340,62 420,56 C480,52 520,38 560,28" fill="none" stroke="#183a2b" strokeWidth="2.2" />
            <circle cx="556" cy="29" r="4" fill="#183a2b" stroke="#dbf49c" strokeWidth="2" />
          </svg>
        </div>

        <div className="sl-admin-card" style={{ padding: '18px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '2px' }}>Catalog by category</h3>
          <p style={{ fontSize: '12px', color: 'var(--sl-muted)', marginBottom: '18px' }}>
            Share of active products
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {(categoryRows.length > 0 ? categoryRows : [
              { label: 'Tech', pct: 42 },
              { label: 'Furniture', pct: 29 },
              { label: 'Clothing', pct: 18 },
              { label: 'Lifestyle', pct: 11 },
            ]).map((row) => (
              <div key={row.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 500, color: 'var(--sl-ink)' }}>{row.label}</span>
                  <span className="tabular-nums" style={{ color: 'var(--sl-muted)', fontWeight: 600 }}>{row.pct}%</span>
                </div>
                <div style={{ height: '6px', background: 'var(--sl-sage)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ width: `${row.pct}%`, height: '100%', background: 'var(--sl-forest)', borderRadius: '99px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="sl-admin-card">
        <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--sl-border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div>
            <h3 style={{ fontSize: '16px', marginBottom: '2px' }}>Recent orders</h3>
            <p style={{ fontSize: '12px', color: 'var(--sl-muted)' }}>The latest purchases across your storefront</p>
          </div>
          <Link to="/admin/orders" className="btn btn-outline" style={{ height: '34px', padding: '0 12px', fontSize: '12px' }}>
            View all orders →
          </Link>
        </div>
        <div className="sl-table-wrap">
          <table className="sl-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--sl-muted)', padding: '24px' }}>
                    No recent orders yet.
                  </td>
                </tr>
              ) : (
                recentOrders.map((o) => {
                  const pill =
                    o.status === 'Delivered'
                      ? 'sl-pill--delivered'
                      : o.status === 'Shipped'
                        ? 'sl-pill--shipped'
                        : 'sl-pill--pending';
                  return (
                    <tr key={o._id}>
                      <td style={{ fontWeight: 600 }}>#{o._id.substring(0, 8)}</td>
                      <td>{o.userId?.name || 'Customer'}</td>
                      <td style={{ color: 'var(--sl-muted)' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                      <td><span className={`sl-pill ${pill}`}>{o.status}</span></td>
                      <td className="tabular-nums" style={{ fontWeight: 600 }}>₹{Number(o.totalAmount || 0).toFixed(2)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
