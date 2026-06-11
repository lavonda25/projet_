import { useState, useEffect } from 'react';
import api from '../hooks/useApi';
import ProductCard from '../components/ProductCard';
import './Home.css';
import Footer from '../components/Footer';

export default function Home({ searchQuery }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (searchQuery) params.search = searchQuery;
        if (selectedCategory !== 'All') params.category = selectedCategory;

        const res = await api.get('/products', { params });
        setProducts(res.data);

        // Extract unique categories
        if (!searchQuery) {
          const cats = ['All', ...new Set(res.data.map(p => p.category).filter(Boolean))];
          setCategories(cats);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery, selectedCategory]);

  return (
    <main className="home-page">
      {!searchQuery && (
        <section className="hero">
          <div className="container">
            <p className="hero-label">Nouvelle collection</p>
            <h1>
              Conçu avec soin<br />
              <em>fait pour vous</em>
            </h1>
            <p className="hero-sub">
              Découvrez notre sélection de produits artisanaux — chacun soigneusement fabriqué.
            </p>
          </div>
        </section>
      )}

      <section className="products-section">
        <div className="container">

          {searchQuery ? (
            <div className="search-results-header">
              <h2>Résultats pour "{searchQuery}"</h2>
              <span className="results-count">
                {products.length} produit{products.length !== 1 ? 's' : ''} trouvé{products.length !== 1 ? 's' : ''}
              </span>
            </div>
          ) : (
            <div className="section-header">
              <h2>Nos produits</h2>

              <div className="category-filters">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat === 'All' ? 'Tous' : cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading ? (
            <div className="products-grid loading">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-img" />
                  <div className="skeleton-body">
                    <div className="skeleton-line" />
                    <div className="skeleton-line short" />
                    <div className="skeleton-line" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state fade-up">
              <span className="icon">🔍</span>
              <h3>Aucun produit trouvé</h3>
              <p>Essayez d’ajuster votre recherche ou explorez toutes les catégories.</p>
            </div>
          ) : (
            <div className="products-grid fade-up">
              {products.map(p => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
       <Footer />
    </main>
  );
}