import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import toast from 'react-hot-toast';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const inStock = product.stock > 0;
  const wishlisted = isWishlisted(product._id);

  const handleAddToCart = () => {
    if (!inStock) return;
    addToCart(product);
    toast.success(`${product.name} ajouté au panier`);
  };

  return (
    <div className="product-card">
      <div className="product-card-img-wrap">

        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="product-card-placeholder">
            <span>🛍</span>
          </div>
        )}

        <button
          className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
          onClick={() => {
            toggleWishlist(product);
            toast.success(
              wishlisted
                ? 'Retiré des favoris'
                : 'Ajouté aux favoris'
            );
          }}
          title={wishlisted ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          {wishlisted ? '♥' : '♡'}
        </button>

        {!inStock && (
          <div className="out-of-stock-overlay">
            Rupture de stock
          </div>
        )}

      </div>

      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>

        <p className="product-card-category">
          {product.category}
        </p>

        <div className="product-card-footer">
          <span className="product-card-price">
            {product.price.toFixed(2)} TND
          </span>

          <span className={`badge ${inStock ? 'badge-green' : 'badge-red'}`}>
            {inStock ? 'En stock' : 'Rupture de stock'}
          </span>
        </div>

        <button
          className="btn-primary product-card-btn"
          onClick={handleAddToCart}
          disabled={!inStock}
        >
          {inStock ? 'Ajouter au panier' : 'Indisponible'}
        </button>

      </div>
    </div>
  );
}