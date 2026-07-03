import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Utensils, Building2, Zap, Activity, Users } from 'lucide-react';

const SOLUTION_LINKS = [
  { label: 'Food Services',                    to: '/solutions/food-services', Icon: Utensils  },
  { label: 'Integrated Facilities Management', to: '/solutions/facilities',    Icon: Building2 },
  { label: 'Infrastructure Solutions',          to: '/solutions/infrastructure', Icon: Zap       },
  { label: 'Healthcare Technology Management', to: '/solutions/healthcare',    Icon: Activity  },
  { label: 'Workforce Solutions',              to: '/solutions/workforce',     Icon: Users     },
];

const NAV_LINKS = [
  { label: 'Home',      to: '/'          },
  { label: 'About Us',  to: '/about'     },
  { label: 'Solutions', to: '/solutions', dropdown: SOLUTION_LINKS },
  { label: 'Sectors',   to: '/sectors'   },
  { label: 'Careers',   to: null         },
  { label: 'Contact',   to: null         },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 80);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (link) => {
    if (!link.to) return false;
    if (link.to === '/') return location.pathname === '/';
    return location.pathname.startsWith(link.to);
  };

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <Link to="/" className="logo" id="main-logo">
        <img src="/logo.webp" alt="Catalyst Logo" style={{ height: 48, width: 'auto' }} />
      </Link>

      <nav className="nav-pill" id="main-nav">
        {NAV_LINKS.map(link => {
          if (link.dropdown) {
            return (
              <div key={link.label} className="nav-item nav-item--has-dropdown">
                <Link
                  to={link.to}
                  className={`nav-link${isActive(link) ? ' active' : ''}`}
                >
                  {link.label}
                  <ChevronDown size={13} strokeWidth={2.5} className="nav-chevron" />
                </Link>
                <div className="nav-dropdown">
                  {link.dropdown.map(d => (
                    <Link key={d.label} to={d.to} className="nav-dropdown-item">
                      <span className="ndi-icon"><d.Icon size={16} strokeWidth={1.8} /></span>
                      <span className="ndi-label">{d.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          }
          if (link.to) {
            return (
              <Link
                key={link.label}
                to={link.to}
                className={`nav-link${isActive(link) ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            );
          }
          return (
            <a
              key={link.label}
              href="#"
              className="nav-link"
              onClick={e => e.preventDefault()}
            >
              {link.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
