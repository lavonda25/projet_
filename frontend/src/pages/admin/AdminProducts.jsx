import { useState, useEffect, useRef } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { adminApi } from '../../hooks/useApi';
import toast from 'react-hot-toast';

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: 'Général',
  isPersonalized: false,
  personalizationFields: ''
};

export default function AdminProducts() {
  const { adminPassword } = useAdmin();
  const api = adminApi(adminPassword);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const fileRef = useRef();

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch {
      toast.error('Échec du chargement des produits');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setImagePreview('');
    setShowForm(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      category: p.category,
      isPersonalized: p.isPersonalized,
      personalizationFields: (p.personalizationFields || []).join(', '),
    });
    setImagePreview(p.image || '');
    setImageFile(null);
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.entries(form).forEach(([k, v]) => {
      if (k === 'personalizationFields') {
        const arr = v
          ? v.split(',').map(s => s.trim()).filter(Boolean)
          : [];
        data.append(k, JSON.stringify(arr));
      } else {
        data.append(k, v);
      }
    });

    if (imageFile) data.append('image', imageFile);

    try {
      if (editing) {
        const res = await api.put(`/products/${editing._id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });

        setProducts(prev =>
          prev.map(p => (p._id === editing._id ? res.data : p))
        );

        toast.success('Produit mis à jour');
      } else {
        const res = await api.post('/products', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });

        setProducts(prev => [res.data, ...prev]);
        toast.success('Produit créé');
      }

      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Échec de l’enregistrement');
    }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Supprimer ce produit ?')) return;

    try {
      await api.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
      toast.success('Produit supprimé');
    } catch {
      toast.error('Échec de la suppression');
    }
  };

  return (
    <div className="admin-section">

      <div className="admin-section-header">
        <h2>Produits</h2>
        <button className="btn-primary" onClick={openCreate}>
          + Ajouter un produit
        </button>
      </div>

      {showForm && (
        <div className="product-form-wrap">

          <h3>{editing ? 'Modifier le produit' : 'Ajouter un produit'}</h3>

          <form onSubmit={handleSubmit} className="product-form">

            <div
              className="pf-image-upload"
              onClick={() => fileRef.current.click()}
            >
              {imagePreview ? (
                <img src={imagePreview} alt="preview" />
              ) : (
                <div className="pf-upload-placeholder">
                  <span>📷</span>
                  <span>Cliquez pour ajouter une image</span>
                </div>
              )}

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleImage}
              />
            </div>

            <div className="pf-fields">

              <div className="form-group">
                <label>Nom du produit *</label>
                <input
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-control"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={2}
                />
              </div>

              <div className="pf-row">

                <div className="form-group">
                  <label>Prix (TND) *</label>
                  <input
                    className="form-control"
                    type="number"
                    step="0.01"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label>Stock *</label>
                  <input
                    className="form-control"
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label>Catégorie</label>
                  <input
                    className="form-control"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  />
                </div>

              </div>

             
               
            

              <div className="pf-actions">
                <button type="submit" className="btn-primary">
                  {editing ? 'Enregistrer' : 'Créer'}
                </button>

                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowForm(false)}
                >
                  Annuler
                </button>
              </div>

            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="admin-loading">Chargement des produits...</div>
      ) : (
        <div className="admin-products-grid">

          {products.map(p => (
            <div className="admin-product-card" key={p._id}>

              <div className="admin-product-img">
                {p.image ? <img src={p.image} alt={p.name} /> : <span>🛍</span>}
                {p.isPersonalized && (
                  <span className="pers-badge">✨ Personnalisé</span>
                )}
              </div>

              <div className="admin-product-info">
                <h4>{p.name}</h4>
                <span className="admin-product-cat">{p.category}</span>

                <div className="admin-product-meta">
                  <span className="admin-product-price">
                    {p.price.toFixed(2)} TND
                  </span>

                  <span className={`badge ${p.stock > 0 ? 'badge-green' : 'badge-red'}`}>
                    {p.stock > 0
                      ? `${p.stock} en stock`
                      : 'Rupture de stock'}
                  </span>
                </div>
              </div>

              <div className="admin-product-actions">
                <button
                  className="btn-outline"
                  style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                  onClick={() => openEdit(p)}
                >
                  Modifier
                </button>

                <button
                  style={{
                    padding: '7px 14px',
                    fontSize: '0.8rem',
                    background: '#FEE2E2',
                    color: '#991B1B',
                    borderRadius: '8px',
                    fontWeight: 600
                  }}
                  onClick={() => deleteProduct(p._id)}
                >
                  Supprimer
                </button>
              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}