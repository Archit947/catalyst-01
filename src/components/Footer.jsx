import { Camera, X, Globe, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Sectors', to: '/sectors' },
  { label: 'Contact', to: '#contact' },
];

const SOLUTIONS = [
  { label: 'Food Services', to: '/solutions/food-services' },
  { label: 'Integrated Facilities', to: '/solutions/facilities' },
  { label: 'Infrastructure', to: '/solutions/infrastructure' },
  { label: 'Healthcare Technology', to: '/solutions/healthcare' },
  { label: 'Workforce Solutions', to: '/solutions/workforce' },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <Link to="/" className="logo footer-logo">
              <img src="/logo.webp" alt="Catalyst Logo" style={{ height: 48, width: 'auto' }} />
            </Link>
            <p className="footer-tagline">
              Partnering with organizations to create healthier workplaces, safer communities,
              and exceptional everyday experiences.
            </p>
            <div className="footer-social">
              <a href="#" className="social-btn" aria-label="LinkedIn"><Globe size={18} /></a>
              <a href="#" className="social-btn" aria-label="Twitter"><X size={18} /></a>
              <a href="#" className="social-btn" aria-label="Instagram"><Camera size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {QUICK_LINKS.map(link => (
                <li key={link.label}><Link to={link.to}>{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Our Solutions</h4>
            <ul className="footer-links">
              {SOLUTIONS.map(sol => (
                <li key={sol.label}><Link to={sol.to}>{sol.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Get In Touch</h4>
            <p className="footer-newsletter-text">
              Ready to create better environments? Let's start a conversation.
            </p>
            <div className="footer-contact">
              <span><MapPin size={14} /> India</span>
              <span><Mail size={14} /> info@catalystservices.in</span>
              <span><Phone size={14} /> +91 (0) 000-000-0000</span>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© 2026 Catalyst Service Solutions. All rights reserved.</span>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
