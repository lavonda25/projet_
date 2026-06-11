import { useState, useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { adminApi } from '../../hooks/useApi';
import toast from 'react-hot-toast';
import './AdminDashboard.css';

const STATUS_OPTS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const STATUS_LABELS = {
  Pending: 'En attente',
  Processing: 'En cours de traitement',
  Shipped: 'Expédiée',
  Delivered: 'Livrée',
  Cancelled: 'Annulée',
};

const STATUS_CLASSES = {
  Pending: 'badge-gray',
  Processing: 'badge-yellow',
  Shipped: 'badge-blue',
  Delivered: 'badge-green',
  Cancelled: 'badge-red',
};

export default function AdminOrders() {
  const { adminPassword } = useAdmin();
  const api = adminApi(adminPassword);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch {
      toast.error('Échec du chargement des commandes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const res = await api.patch(`/orders/${orderId}/status`, { status });
      setOrders(prev => prev.map(o => (o._id === orderId ? res.data : o)));
      if (selectedOrder?._id === orderId) setSelectedOrder(res.data);
      toast.success(`Statut mis à jour: ${STATUS_LABELS[status]}`);
    } catch {
      toast.error('Échec de la mise à jour');
    }
  };

  const deleteOrder = async (orderId) => {
    if (!confirm('Supprimer cette commande ?')) return;
    try {
      await api.delete(`/orders/${orderId}`);
      setOrders(prev => prev.filter(o => o._id !== orderId));
      if (selectedOrder?._id === orderId) setSelectedOrder(null);
      toast.success('Commande supprimée');
    } catch {
      toast.error('Échec de la suppression');
    }
  };

  const filtered =
    statusFilter === 'All'
      ? orders
      : orders.filter(o => o.status === statusFilter);

  return (
    <div className="admin-section">

      <div className="admin-section-header">
        <h2>Commandes</h2>
        <div className="filter-tabs">
          {['All', ...STATUS_OPTS].map(s => (
            <button
              key={s}
              className={`filter-tab ${statusFilter === s ? 'active' : ''}`}
              onClick={() => setStatusFilter(s)}
            >
              {s === 'All' ? 'Tous' : STATUS_LABELS[s]}
              {s !== 'All' && (
                <span className="tab-count">
                  {orders.filter(o => o.status === s).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="admin-loading">Chargement des commandes...</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <span className="icon">📋</span>
          <h3>Aucune commande</h3>
          <p>Les commandes des clients apparaîtront ici.</p>
        </div>
      ) : (
        <div className="orders-layout">

          {/* LIST */}
          <div className="orders-list">
            {filtered.map(order => (
              <div
                key={order._id}
                className={`order-card-admin ${selectedOrder?._id === order._id ? 'selected' : ''}`}
                onClick={() => setSelectedOrder(order)}
              >
                <div className="order-card-top">
                  <div>
                    <h3>{order.firstName} {order.lastName}</h3>
                    <span className="order-phone">{order.phone}</span>
                  </div>
                  <span className={`badge ${STATUS_CLASSES[order.status]}`}>
                    {STATUS_LABELS[order.status]}
                  </span>
                </div>

                <div className="order-card-bottom">
                  <span className="order-address-preview">📍 {order.address}</span>
                  <span className="order-total-admin">{order.total.toFixed(2)} TND</span>
                </div>

                <div className="order-meta">
                  <span>
                    {new Date(order.createdAt).toLocaleDateString('fr-TN', {
                      day: '2-digit', month: 'short', year: 'numeric',
                    })}
                  </span>
                  <span>{order.items.length} article{order.items.length !== 1 ? 's' : ''}</span>
                </div>
              </div>
            ))}
          </div>

          {/* DETAIL PANEL */}
          {selectedOrder && (
            <div className="order-detail-panel">
              <div className="panel-header">
                <h3>Détails de la commande</h3>
                <button className="panel-close" onClick={() => setSelectedOrder(null)}>✕</button>
              </div>

              <div className="panel-customer">
                <div className="customer-avatar">
                  {selectedOrder.firstName[0]}{selectedOrder.lastName[0]}
                </div>
                <div>
                  <strong>{selectedOrder.firstName} {selectedOrder.lastName}</strong>
                  <span>{selectedOrder.phone}</span>
                  <span>{selectedOrder.address}</span>
                </div>
              </div>

              <div className="panel-section">
                <h4>Modifier le statut</h4>
                <div className="status-buttons">
                  {STATUS_OPTS.map(s => (
                    <button
                      key={s}
                      className={`status-btn ${selectedOrder.status === s ? 'active' : ''}`}
                      onClick={() => updateStatus(selectedOrder._id, s)}
                    >
                      {STATUS_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-section">
                <h4>Articles</h4>
                {selectedOrder.items.map((item, i) => {
                  const itemImg = item.images?.[0] || item.image || null;
                  return (
                    <div className="panel-item" key={i}>
                      <div className="panel-item-img">
                        {itemImg ? <img src={itemImg} alt={item.name} /> : <span>🛍</span>}
                      </div>
                      <div className="panel-item-info">
                        <strong>{item.name}</strong>

                        {/* ── PERSONNALISATION ── */}
                        {item.personalization &&
                          Object.keys(item.personalization).length > 0 && (
                            <div className="pers-tags-wrap">
                              {Object.entries(item.personalization).map(([k, v]) => (
                                <span key={k} className="pers-tag">
                                  <span className="pers-tag-key">{k}:</span> {v}
                                </span>
                              ))}
                            </div>
                          )}

                        <span>× {item.quantity} — {(item.price * item.quantity).toFixed(2)} TND</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="panel-totals">
                <div>
                  <span>Sous-total</span>
                  <span>{selectedOrder.subtotal.toFixed(2)} TND</span>
                </div>
                <div>
                  <span>Livraison</span>
                  <span>{selectedOrder.deliveryFee.toFixed(2)} TND</span>
                </div>
                <div className="panel-total-final">
                  <span>Total</span>
                  <span>{selectedOrder.total.toFixed(2)} TND</span>
                </div>
              </div>

              <button className="delete-order-btn" onClick={() => deleteOrder(selectedOrder._id)}>
                🗑 Supprimer la commande
              </button>
            </div>
          )}

        </div>
      )}
    </div>
  );
}