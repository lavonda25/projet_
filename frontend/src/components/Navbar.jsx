import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import CartDrawer from './CartDrawer';
import './Navbar.css';


export default function Navbar({ searchQuery, setSearchQuery }) {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') navigate('/');
  };

  return (
    <>
      <nav className="navbar">
        <div className="container navbar-inner">

          <Link to="/" className="nav-logo">
  <img src="logo.png" alt="VIRTU-REEL" className="logo-img" />
</Link>

          <div className="nav-links">
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
              Produits
            </Link>

          

            <Link to="/wishlist" className={location.pathname === '/wishlist' ? 'active' : ''}>
              Favoris
            </Link>
          </div>

          <form className="nav-search" onSubmit={handleSearch}>
            <span className="search-icon">⌕</span>

            <input
              type="text"
              placeholder="Rechercher des produits..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </form>

          <div className="nav-actions">
            <Link to="/wishlist" className="icon-btn" title="Favoris">
              <span>♡</span>
              {wishlist.length > 0 && (
                <span className="count-badge">{wishlist.length}</span>
              )}
            </Link>

            <button
              className="icon-btn"
              onClick={() => setCartOpen(true)}
              title="Panier"
            >
              <span>🛒</span>
              {cartCount > 0 && (
                <span className="count-badge">{cartCount}</span>
              )}
            </button>
          </div>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </button>

        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Produits
            </Link>

            <Link to="/personalized" onClick={() => setMenuOpen(false)}>
              Personnalisé
            </Link>

            <Link to="/wishlist" onClick={() => setMenuOpen(false)}>
              Favoris
            </Link>
          </div>
        )}
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}