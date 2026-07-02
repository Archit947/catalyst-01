import { useScrollReveal } from '../hooks/useScrollReveal';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Shared layout for individual Solution pages.
 * @param {{
 *   accent: string,
 *   Icon: React.FC,
 *   title: string,
 *   tagline: string,
 *   intro: string[],
 *   sections: { heading?: string, items: string[] }[],
 *   focus?: string
 * }} props
 */
export default function SolutionPageTemplate({ accent, Icon, title, tagline, intro, sections, focus }) {
  useScrollReveal();

  return (
    /* CSS variable available to all descendants */
    <div style={{ '--sol-accent': accent }}>

      {/* ── HERO ── */}
      <section className="sol-page-hero">
        <Navbar />
        <div className="container">
          <div className="sph-content" data-animate>
            <div className="sph-icon-wrap">
              <Icon size={40} strokeWidth={1.4} />
            </div>
            <span className="section-eyebrow">Our Solutions</span>
            <h1 className="sph-title">{title}</h1>
            <p className="sph-tagline">{tagline}</p>
          </div>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="sol-intro-section">
        <div className="container">
          <div className="si-body" data-animate>
            {intro.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* ── WHAT WE DELIVER ── */}
      <section className="sol-deliver-section">
        <div className="container">
          <h2 className="sol-deliver-title section-title" data-animate>
            What We <span className="highlight">Deliver</span>
          </h2>
          <div className={`sol-deliver-grid${sections.length > 1 ? ' sol-deliver-grid--multi' : ''}`} data-animate>
            {sections.map((section, i) => (
              <div key={i} className="sol-deliver-col">
                {section.heading && (
                  <h3 className="sol-deliver-col-heading">{section.heading}</h3>
                )}
                <ul className="sol-deliver-list">
                  {section.items.map(item => (
                    <li key={item}>
                      <span className="sol-deliver-dot" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR FOCUS ── */}
      {focus && (
        <section className="sol-focus-section">
          <div className="container">
            <div className="sol-focus-inner" data-animate>
              <span className="sol-focus-label">Our Focus</span>
              <p className="sol-focus-quote">{focus}</p>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
