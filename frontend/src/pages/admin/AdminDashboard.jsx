import { useState, useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { adminApi } from '../../hooks/useApi';
import AdminOrders from './AdminOrders';
import AdminProducts from './AdminProducts';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { adminPassword, logout } = useAdmin();
  const [tab, setTab] = useState('orders');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const api = adminApi(adminPassword);
    api.get('/admin/stats').then(res => setStats(res.data)).catch(() => {});
  }, [adminPassword]);

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">

        <div className="admin-brand">
          <span>✦</span>
          <span>Admin </span>
        </div>

        <nav className="admin-nav">
          <button
            className={tab === 'orders' ? 'active' : ''}
            onClick={() => setTab('orders')}
          >
            <span>📋</span> Commandes
          </button>

          <button
            className={tab === 'products' ? 'active' : ''}
            onClick={() => setTab('products')}
          >
            <span>🛍</span> Produits
          </button>
        </nav>

        <button className="admin-logout" onClick={logout}>
          ← Déconnexion
        </button>

      </aside>

      <main className="admin-main">

        <div className="admin-topbar">
          <h1>
            {tab === 'orders' ? 'Commandes' : 'Produits'}
          </h1>

          {stats && (
            <div className="admin-stats">

              <div className="stat-pill">
                <span>{stats.pendingOrders}</span>
                <small>En attente</small>
              </div>

              <div className="stat-pill">
                <span>{stats.totalOrders}</span>
                <small>Commandes</small>
              </div>

              <div className="stat-pill">
                <span>{stats.totalProducts}</span>
                <small>Produits</small>
              </div>

              <div className="stat-pill accent">
                <span>{stats.totalRevenue.toFixed(0)} TND</span>
                <small>Revenus</small>
              </div>

            </div>
          )}
        </div>

        {tab === 'orders' ? <AdminOrders /> : <AdminProducts />}

      </main>
    </div>
  );
}