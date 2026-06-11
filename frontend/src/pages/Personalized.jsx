import { useState } from 'react';
import api from '../hooks/useApi';
import toast from 'react-hot-toast';
import './Personalized.css';

export default function Personalized() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    description: '',
    modelLink: '',
  });
  const [images, setImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImages = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.firstName.trim() || !form.lastName.trim() || !form.phone.trim() || !form.description.trim()) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setSubmitting(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      images.forEach(img => data.append('images', img));

      await api.post('/personalized-requests', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Votre demande a été envoyée avec succès !');
      setForm({ firstName: '', lastName: '', phone: '', description: '', modelLink: '' });
      setImages([]);
    } catch {
      toast.error('Échec de l\'envoi. Réessayez.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="personalized-page container fade-up">
      <div className="section-title">

        <h1>Commande personnalisée</h1>


      </div>

      <div className="pers-form-container">
        <form className="pers-request-form" onSubmit={handleSubmit}>

          <div className="pers-form-row">
            <div className="form-group">
              <label>Prénom <span className="required">*</span></label>
              <input
                type="text"
                name="firstName"
                className="form-control"
                placeholder="Entrez votre prénom"
                value={form.firstName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Nom <span className="required">*</span></label>
              <input
                type="text"
                name="lastName"
                className="form-control"
                placeholder="Entrez votre nom"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Numéro de téléphone <span className="required">*</span></label>
            <input
              type="tel"
              name="phone"
              className="form-control"
              placeholder="+216 XX XXX XXX"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Description <span className="required">*</span></label>
            <textarea
              name="description"
              className="form-control"
              placeholder="Décrivez votre demande personnalisée..."
              rows={5}
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Lien du modèle</label>
            <input
              type="url"
              name="modelLink"
              className="form-control"
              placeholder="https://example.com/model"
              value={form.modelLink}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Importer des images</label>
            <div className="file-upload-zone">
              <input
                type="file"
                id="images"
                multiple
                accept="image/*"
                onChange={handleImages}
                style={{ display: 'none' }}
              />
              <label htmlFor="images" className="file-upload-label">
                {images.length > 0
                  ? `${images.length} fichier(s) sélectionné(s)`
                  : 'Sélect. fichiers — Aucun fichier choisi'}
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="btn-amber"
            disabled={submitting}
            style={{ width: '100%', marginTop: '8px', padding: '14px', borderRadius: '10px', fontSize: '1rem' }}
          >
            {submitting ? 'Envoi en cours...' : 'Envoyer la demande'}
          </button>
        </form>
      </div>
    </main>
  );
}