import { ArrowRight } from 'lucide-react';

export default function AboutCatalyst() {
  return (
    <section className="about-section" id="about-catalyst">
      <div className="container">
        <div className="about-grid">

          {/* ── Text Side ── */}
          <div className="about-text">
            <p className="section-eyebrow" data-animate="">About Catalyst</p>
            <h2 className="section-title" data-animate="" style={{ transitionDelay: '0.1s' }}>
              An Integrated <span className="highlight">Services Partner</span>
            </h2>
            <p className="about-lead" data-animate="" style={{ transitionDelay: '0.2s' }}>
              Catalyst Service Solutions is an integrated services partner dedicated to enhancing
              the environments where people work, heal, learn, live, and connect.
            </p>
            <p className="about-body" data-animate="" style={{ transitionDelay: '0.3s' }}>
              By combining operational excellence, technology, and human-centered solutions,
              we help organizations improve performance, elevate experiences, and create lasting value.
            </p>
            <a
              href="#sectors"
              className="btn-primary"
              data-animate=""
              style={{ transitionDelay: '0.4s' }}
            >
              Explore Our Sectors <ArrowRight size={16} />
            </a>
          </div>

          {/* ── Visual Side ── */}
          <div className="about-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            <div className="about-img-wrap">
              <img src="/fm.png" alt="Catalyst facilities management" className="about-img" />

              {/* Floating badge — bottom-left */}
              <div className="about-float-badge about-float-badge--white">
                <span className="afb-num">5</span>
                <span className="afb-txt">Key Sectors</span>
              </div>

              {/* Floating badge — top-right */}
              <div className="about-float-badge about-float-badge--orange">
                <span className="afb-num">3+</span>
                <span className="afb-txt">Service Pillars</span>
              </div>

              {/* Decorative ring */}
              <div className="about-img-ring"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
