import { Camera, X, Globe, MapPin, Phone, Send } from 'lucide-react';

const QUICK_LINKS = ['Home', 'Our Menu', 'About Us', 'Blog', 'Contact'];
const CATEGORIES = ['Salads & Bowls', 'Grills & Mains', 'Pasta & Rice', 'Desserts', 'Fresh Drinks'];

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <a href="#" className="logo footer-logo">
              <img src="/logo.webp" alt="Food Logo" style={{ height: 48, width: 'auto' }} />
            </a>
            <p className="footer-tagline">
              Fresh, organic, and delivered with love. Taste the difference in every bite.
            </p>
            <div className="footer-social">
              <a href="#" className="social-btn" aria-label="Instagram"><Camera size={18} /></a>
              <a href="#" className="social-btn" aria-label="Twitter"><X size={18} /></a>
              <a href="#" className="social-btn" aria-label="Facebook"><Globe size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {QUICK_LINKS.map(link => (
                <li key={link}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              {CATEGORIES.map(cat => (
                <li key={cat}><a href="#">{cat}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Newsletter</h4>
            <p className="footer-newsletter-text">Subscribe for weekly deals and seasonal menu updates.</p>
            <form className="footer-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Your email" className="footer-input" autoComplete="email" />
              <button type="submit" className="footer-submit" aria-label="Subscribe">
                <Send size={16} />
              </button>
            </form>
            <div className="footer-contact">
              <span><MapPin size={14} /> 42 Gourmet Lane, New York</span>
              <span><Phone size={14} /> +1 (555) 019-2000</span>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© 2026 Food. All rights reserved.</span>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
