import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import api from '../hooks/useApi';
import toast from 'react-hot-toast';
import './Checkout.css';

const DELIVERY_FEE = 8;

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', address: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) { toast.error('Your cart is empty'); return; }
    setSubmitting(true);
    try {
      const items = cart.map(i => ({
        productId: i._id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        image: i.image,
        personalization: i.personalization || null,
      }));
      const res = await api.post('/orders', { ...form, items, subtotal });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/order/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="checkout-page container fade-up">
        <div className="empty-state">
          <span className="icon">🛍</span>
          <h3>Votre panier est  vide.</h3>
          <p>Ajoutez des produits avant de passer commande.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page container fade-up">
      <h1>Valider la commande</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Adresse de livraison</h2>
          <p className="form-note">Paiement à la livraison · 8 DT de frais de livraison</p>

          <div className="form-row">
            <div className="form-group">
              <label>Prénom</label>
              <input className="form-control" name="firstName" value={form.firstName} onChange={handleChange} placeholder="votre prénom" required />
            </div>
            <div className="form-group">
              <label>Nom</label>
              <input className="form-control" name="lastName" value={form.lastName} onChange={handleChange} placeholder="votre nom" required />
            </div>
          </div>

          <div className="form-group">
            <label> Téléphone</label>
            <input className="form-control" name="phone" value={form.phone} onChange={handleChange} placeholder="+216 XX XXX XXX" required />
          </div>

          <div className="form-group">
            <label>Adresse de livraison</label>
            <textarea className="form-control" name="address" value={form.address} onChange={handleChange} placeholder="Rue, Ville, Gouvernorat..." rows={3} required />
          </div>

          <button type="submit" className="btn-amber place-order-btn" disabled={submitting}>
            {submitting ? 'Traitement de la commande...' : 'Confirmer la commande'}
          </button>
        </form>

        <div className="order-summary">
          <h2>Détails de la commande</h2>
          <div className="order-items">
            {cart.map(item => (
              <div className="order-item" key={item._cartKey}>
                <div className="order-item-img">
                  {item.image ? <img src={item.image} alt={item.name} /> : <span>🛍</span>}
                </div>
                <div className="order-item-info">
                  <span className="order-item-name">{item.name}</span>
                  {item.personalization && (
                    <div className="order-item-pers">
                      {Object.entries(item.personalization).map(([k, v]) => (
                        <span key={k}>{k}: {v}</span>
                      ))}
                    </div>
                  )}
                  <span className="order-item-qty">× {item.quantity}</span>
                </div>
                <span className="order-item-price">{(item.price * item.quantity).toFixed(2)} TND</span>
              </div>
            ))}
          </div>

          <div className="summary-totals">
            <div className="total-row">
              <span>Sous-total</span>
              <span>{subtotal.toFixed(2)} TND</span>
            </div>
            <div className="total-row">
              <span>Frais de livraison </span>
              <span>{DELIVERY_FEE.toFixed(2)} TND</span>
            </div>
            <div className="total-row total-final">
              <span>Total</span>
              <span>{(subtotal + DELIVERY_FEE).toFixed(2)} TND</span>
            </div>
          </div>

          <div className="cod-note">
            <span>🚚💵</span>
            <span>Paiement à la livraison.</span>
          </div>
        </div>
      </div>
    </main>
  );
}
