import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartDrawer.css';

const DELIVERY_FEE = 8;

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQty, subtotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      <div className={`drawer-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? 'open' : ''}`}>

        <div className="drawer-header">
          <h2>Votre panier</h2>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <span>🛍</span>
            <p>Votre panier est vide</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div className="cart-item" key={item._cartKey}>
                  <div className="cart-item-img">
                    {item.image ? <img src={item.image} alt={item.name} /> : <span>🛍</span>}
                  </div>

                  <div className="cart-item-info">
                    <h4>{item.name}</h4>

                    {item.personalization && (
                      <div className="cart-item-personalization">
                        {Object.entries(item.personalization).map(([k, v]) => (
                          <span key={k}>
                            {k} : {v}
                          </span>
                        ))}
                      </div>
                    )}

                    <span className="cart-item-price">
                      {item.price.toFixed(2)} TND
                    </span>
                  </div>

                  <div className="cart-item-controls">
                    <div className="qty-control">
                      <button onClick={() => updateQty(item._cartKey, item.quantity - 1)}>
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQty(item._cartKey, item.quantity + 1)}>
                        +
                      </button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item._cartKey)}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-totals">
                <div className="total-row">
                  <span>Sous-total</span>
                  <span>{subtotal.toFixed(2)} TND</span>
                </div>

                <div className="total-row">
                  <span>Livraison</span>
                  <span>{DELIVERY_FEE.toFixed(2)} TND</span>
                </div>

                <div className="total-row total-final">
                  <span>Total</span>
                  <span>{(subtotal + DELIVERY_FEE).toFixed(2)} TND</span>
                </div>
              </div>

              <button className="btn-amber checkout-btn" onClick={handleCheckout}>
                Passer la commande
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}