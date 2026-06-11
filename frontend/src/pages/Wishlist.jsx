import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist } = useWishlist();

  return (
    <main className="wishlist-page container fade-up">
      <div className="wishlist-header">
        <h1>Mes favoris</h1>
        <span className="wishlist-count">
          {wishlist.length} article{wishlist.length !== 1 ? 's' : ''}
        </span>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          <span className="icon">♡</span>
          
          <h3>Aucun favori pour le moment</h3>
          
          <p>
            Parcourez nos produits et cliquez sur l’icône cœur pour les ajouter à vos favoris.
          </p>

          <Link to="/" className="btn-primary">
            Parcourir les produits
          </Link>
        </div>
      ) : (
        <div className="products-grid fade-up" style={{ marginTop: '32px' }}>
          {wishlist.map(p => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}