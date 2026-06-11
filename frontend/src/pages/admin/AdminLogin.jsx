import { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import api from '../../hooks/useApi';
import toast from 'react-hot-toast';
import './AdminLogin.css';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAdmin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/admin/login', { password });
      login(password);
      toast.success('Bienvenue, Admin !');
    } catch {
      toast.error('Mot de passe invalide');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login-card">

        <div className="admin-login-logo">
          <span>✦</span>
          <h1>Panneau Admin</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Mot de passe admin</label>

            <input
              type="password"
              className="form-control"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Entrez le mot de passe..."
              autoFocus
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', padding: '13px', marginTop: '8px' }}
            disabled={loading}
          >
            {loading ? 'Vérification...' : 'Se connecter'}
          </button>
        </form>

        <p className="admin-hint">
          Mot de passe par défaut : <code>admin123</code> (à changer dans .env)
        </p>

      </div>
    </div>
  );
}