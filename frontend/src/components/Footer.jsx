import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">

        <div className="footer-section">
          <h2 className="footer-logo">VIRTU_REEL</h2>
          <p>
           ! نورتوا المحل
          </p>
        </div>

        <div className="footer-section">
          <h3>Liens rapides</h3>
            <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/products">Produits</Link></li>
    <li><Link to="/wishlist">Favoris</Link></li>
        </ul>
        </div>

       
<div className="footer-section">
  <h3>Contact</h3>
  <p>Email : virtu_reel@gmail.com</p>
  <p>Téléphone : +216 26 250 803 </p>
  <p>Tunisie</p>
</div>

<div className="footer-section">
  <h3>Suivez-nous</h3>

  <div className="social-links">
    <a href="https://facebook.com" target="_blank" rel="noreferrer">
      Facebook
    </a>

    <a href="https://www.instagram.com/virtu_reel.tn?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer">
      Instagram
    </a>

    <a href="https://tiktok.com" target="_blank" rel="noreferrer">
      TikTok
    </a>
  </div>
</div>

</div>

<div className="footer-bottom">
  © {new Date().getFullYear()} VIRTU_REEL. Tous droits réservés.
</div>
    </footer>
  );
}