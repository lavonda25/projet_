import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../hooks/useApi';
import './OrderConfirmation.css';

const STATUS_STEPS = ['En attente', 'En cours de traitement', 'Expédiée', 'Livrée'];
const STATUS_ICONS = {
  'En attente': '📋',
  'En cours de traitement': '⚙️',
  'Expédiée': '🚚',
  'Livrée': '✅',
  'Annulée': '❌'
};

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`)
      .then(res => setOrder(res.data))
      .catch(err => setError(err.response?.data?.message || 'Commande introuvable'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="order-loading">Chargement des détails de la commande...</div>;

  if (error) return (
    <div className="container fade-up" style={{padding:'80px 0',textAlign:'center'}}>
      <h2>Commande introuvable</h2>
      <p style={{color:'var(--muted)',marginTop:'8px'}}>{error}</p>
      <Link to="/" className="btn-primary" style={{display:'inline-block',marginTop:'24px'}}>
        Retour à la boutique
      </Link>
    </div>
  );

  const stepIndex = STATUS_STEPS.indexOf(order.status);
  const isCancelled = order.status === 'Annulée';

  return (
    <main className="order-page container fade-up">
      <div className="order-success-header">
        <div className="success-icon">{STATUS_ICONS[order.status] || '📋'}</div>
        <div>
          <h1>
            {order.status === 'Livrée' ? 'Commande livrée !' : 'Commande confirmée !'}
          </h1>
          <p>Numéro de commande : <code>{order._id}</code></p>
        </div>
      </div>

      {/* Status tracker */}
      {!isCancelled && (
        <div className="status-tracker">
          {STATUS_STEPS.map((step, i) => (
            <div
              key={step}
              className={`status-step ${i <= stepIndex ? 'done' : ''} ${i === stepIndex ? 'current' : ''}`}
            >
              <div className="status-dot">
                {i < stepIndex ? '✓' : i + 1}
              </div>
              <span>{step}</span>
              {i < STATUS_STEPS.length - 1 && (
                <div className={`status-line ${i < stepIndex ? 'done' : ''}`} />
              )}
            </div>
          ))}
        </div>
      )}

      {isCancelled && (
        <div className="cancelled-badge">
          <span>❌</span> Cette commande a été annulée.
        </div>
      )}

      <div className="order-details-grid">
        <div className="order-card">
          <h2>Articles commandés</h2>

          {order.items.map((item, i) => (
            <div className="order-detail-item" key={i}>
              <div className="order-detail-img">
                {item.image ? <img src={item.image} alt={item.name} /> : <span>🛍</span>}
              </div>

              <div className="order-detail-info">
                <strong>{item.name}</strong>

                {item.personalization &&
                  Object.entries(item.personalization).map(([k, v]) => (
                    <span key={k} className="pers-tag">
                      {k} : {v}
                    </span>
                  ))
                }

                <span className="order-detail-qty">× {item.quantity}</span>
              </div>

              <span className="order-detail-price">
                {(item.price * item.quantity).toFixed(2)} TND
              </span>
            </div>
          ))}

          <div className="order-totals-mini">
            <div><span>Sous-total</span><span>{order.subtotal.toFixed(2)} TND</span></div>
            <div><span>Livraison</span><span>{order.deliveryFee.toFixed(2)} TND</span></div>
            <div className="final"><span>Total</span><span>{order.total.toFixed(2)} TND</span></div>
          </div>
        </div>

        <div className="order-card">
          <h2>Détails de livraison</h2>

          <div className="delivery-info">
            <div><label>Nom</label><span>{order.firstName} {order.lastName}</span></div>
            <div><label>Téléphone</label><span>{order.phone}</span></div>
            <div><label>Adresse</label><span>{order.address}</span></div>
            <div><label>Paiement</label><span>Paiement à la livraison</span></div>
            <div>
              <label>Statut</label>
              <span className={`badge ${
                order.status === 'Livrée' ? 'badge-green' :
                order.status === 'Expédiée' ? 'badge-blue' :
                order.status === 'En cours de traitement' ? 'badge-yellow' :
                order.status === 'Annulée' ? 'badge-red' : 'badge-gray'
              }`}>
                {order.status}
              </span>
            </div>
          </div>

          <div className="cod-note" style={{marginTop:'16px'}}>
            <span>💵</span>
            <span>
              Veuillez préparer <strong>{order.total.toFixed(2)} TND</strong> à la livraison
            </span>
          </div>
        </div>
      </div>

      <div style={{textAlign:'center',marginTop:'32px'}}>
        <Link to="/" className="btn-outline">
          Continuer vos achats
        </Link>
      </div>
    </main>
  );
}