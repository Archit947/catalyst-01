import { Activity, MonitorCheck, Lightbulb, CheckCircle, ArrowRight, HeartPulse } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const HEALTHCARE_SERVICES = [
  {
    title: 'Medical Asset Management',
    desc: 'Gain complete visibility into every medical asset with centralised tracking, lifecycle planning, utilisation monitoring, and maintenance management that support informed operational decisions.',
    icon: '📊',
  },
  {
    title: 'Complaint Management',
    desc: 'A structured digital complaint management system enables faster issue reporting, transparent service tracking, and timely resolution to minimise equipment downtime.',
    icon: '📱',
  },
  {
    title: 'Preventive & Corrective Maintenance',
    desc: 'Proactive maintenance programmes and responsive engineering support improve equipment reliability, extend asset life, and reduce operational interruptions.',
    icon: '🔧',
  },
  {
    title: 'Clinical Engineering Support',
    desc: 'Dedicated technical expertise supports hospitals with equipment assessments, performance optimisation, regulatory compliance, and technology planning.',
    icon: '⚕️',
  },
  {
    title: 'Lifecycle Management',
    desc: 'From installation and commissioning to replacement planning, every stage of the equipment lifecycle is managed to maximise long-term value.',
    icon: '🔄',
  },
  {
    title: 'Smart Healthcare Operations',
    desc: 'Digital dashboards, asset tracking, maintenance schedules, performance reports, and operational analytics provide healthcare teams with a connected view of their technology ecosystem.',
    icon: '💡',
  },
];

const BEYOND_HTM = [
  {
    title: 'Hospital Consulting',
    sub: 'Strategic solutions for better care outcomes.',
    desc: 'From operational assessments and workflow optimisation to healthcare planning and advisory services, Catalyst works alongside healthcare leaders to improve efficiency, patient experience, and long-term institutional performance.',
    icon: '🏛️',
  },
  {
    title: 'Healthcare Projects',
    sub: 'Designing healthcare infrastructure for tomorrow.',
    desc: 'Our project teams support the planning and execution of healthcare facilities with a focus on functionality, compliance, operational readiness, and future scalability — creating environments built around the evolving needs of modern healthcare.',
    icon: '🏥',
  },
  {
    title: 'Integrated Food & Facility Management',
    sub: 'Creating safe, efficient environments that enable wellbeing.',
    desc: 'Healthcare extends beyond clinical spaces. Catalyst delivers integrated facility management, patient dining, housekeeping, infection-control support, and workplace services that help hospitals maintain safe, hygienic, and patient-focused environments aligned with NABH and JCI expectations.',
    icon: '🤝',
  },
];

const WHY_CATALYST = [
  {
    title: 'Integrated Healthcare Expertise',
    desc: 'A comprehensive approach that brings together technology, infrastructure, operations, and support services under one trusted partner.',
  },
  {
    title: 'Lifecycle-Focused Asset Management',
    desc: 'Structured lifecycle planning helps maximise equipment performance, utilisation, and long-term value.',
  },
  {
    title: 'Intelligent Service Management',
    desc: 'Digital asset visibility, complaint management, and performance reporting support informed operational decisions.',
  },
  {
    title: 'Clinical Engineering Excellence',
    desc: 'Experienced technical professionals work closely with healthcare teams to maintain reliable and compliant medical technology.',
  },
  {
    title: 'Future-Ready Healthcare Infrastructure',
    desc: 'From hospital consulting to project execution, every solution is designed with long-term operational success in mind.',
  },
  {
    title: 'A Partner in Better Care',
    desc: 'Our focus extends beyond maintaining equipment — we help healthcare organisations build environments where technology, infrastructure, and support services work together to improve patient outcomes.',
  },
];

/* ─────────────────────────────────────────────
   SECTIONS
───────────────────────────────────────────── */
function HealthcareHero() {
  return (
    <section className="sp-hero sp-hero--red">
      <Navbar />
      <div className="container">
        <div className="sp-hero-content" data-animate="">
          <div className="sp-hero-icon sp-icon--red">
            <Activity size={36} strokeWidth={1.4} />
          </div>
          <p className="section-eyebrow">Healthcare Technology Management</p>
          <h1 className="sp-hero-title">
            Technology That Supports Better Care.{' '}
            <span className="highlight">Expertise That Strengthens Every Hospital.</span>
          </h1>
          <p className="sp-hero-sub">Reliable medical technology supports confident clinical decisions.</p>
          <div className="sp-hero-ctas">
            <a href="#services" className="btn-primary">Explore Healthcare Technology <ArrowRight size={16} /></a>
            <a href="#contact" className="btn-outline">Speak with Our Healthcare Experts</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function HealthcareIntro() {
  return (
    <section className="sp-intro-section">
      <div className="container">
        <div className="sp-intro-grid">
          <div className="sp-intro-text" data-animate="">
            <p className="section-eyebrow">Our Approach</p>
            <h2 className="section-title">
              Empowering Better Care Through{' '}
              <span className="highlight">Smarter Technology</span>
            </h2>
            <p className="sp-intro-lead">
              Exceptional healthcare depends on more than advanced medical equipment — it depends
              on technology that is available, reliable, and expertly managed throughout its lifecycle.
            </p>
            <p className="sp-intro-body">
              Catalyst partners with healthcare institutions to optimise medical technology, improve
              operational efficiency, and support clinical teams with intelligent Healthcare
              Technology Management services.
            </p>
            <p className="sp-intro-body">
              Through structured asset management, responsive engineering support, and digital service
              intelligence, we help hospitals maximise equipment performance while enabling safer care,
              stronger operational control, and better patient outcomes.
            </p>
          </div>
          <div className="sp-intro-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            <div className="sp-intro-img-wrap">
              <img src="/Gemini_Generated_Image_f8mt7nf8mt7nf8mt.png" alt="Healthcare Technology" className="sp-intro-img" />
              <div className="sp-intro-badge sp-badge--red">
                <span className="spb-num">6</span>
                <span className="spb-txt">Core Services</span>
              </div>
              <div className="sp-intro-badge sp-badge--light sp-badge--top">
                <HeartPulse size={18} style={{ color: '#e74c3c' }} />
                <span className="spb-txt">NABH & JCI Aligned</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HealthcareServices() {
  return (
    <section className="sp-services-section" id="services">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Core Services</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Our Healthcare Technology <span className="highlight">Services</span>
        </h2>
        <p className="sp-services-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          From asset management and complaint resolution to clinical engineering and smart
          hospital operations, every service is designed to maximise technology reliability
          and support clinical excellence.
        </p>
        <div className="sp-services-grid">
          {HEALTHCARE_SERVICES.map((svc, i) => (
            <div key={svc.title} className="sp-svc-card sp-svc-card--red" data-animate=""
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
              <span className="sp-svc-icon">{svc.icon}</span>
              <h3 className="sp-svc-title">{svc.title}</h3>
              <p className="sp-svc-desc">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AssetManagementFeature() {
  return (
    <section className="sp-feature-section sp-feature--dark-red">
      <div className="container">
        <div className="sp-feature-inner" data-animate="">
          <div className="sp-feature-left">
            <span className="sp-feature-badge">Asset Intelligence</span>
            <h2 className="sp-feature-title">Every Asset Accounted For. Every Decision Informed.</h2>
            <p className="sp-feature-sub">Digital Intelligence for Smarter Hospitals</p>
            <p className="sp-feature-body">
              Medical technology represents one of a hospital's most valuable investments.
              Catalyst's Asset Management approach provides complete visibility into equipment
              location, performance, maintenance history, utilisation, and lifecycle status.
              This enables healthcare leaders to improve planning, optimise investments, and
              ensure critical devices remain available whenever needed.
            </p>
            <p className="sp-feature-body">
              When medical equipment requires attention, every minute matters. Our Complaint
              Management platform streamlines issue reporting, tracks service requests in real
              time, and ensures faster resolution through structured workflows and transparent
              communication — resulting in improved equipment availability and greater confidence
              for clinical teams.
            </p>
            <p className="sp-feature-body" style={{ fontStyle: 'italic', opacity: 0.8 }}>
              Visibility transforms medical assets into strategic healthcare resources.
            </p>
            <div className="sp-feature-tags">
              {['Centralised Tracking', 'Lifecycle Planning', 'Rapid Response', 'Compliance Ready'].map(t => (
                <span key={t} className="sp-feature-tag sp-ftag--red">
                  <CheckCircle size={13} strokeWidth={2.5} />{t}
                </span>
              ))}
            </div>
          </div>
          <div className="sp-feature-right">
            <div className="sp-feature-visual sp-fv--red">
              <MonitorCheck size={64} strokeWidth={0.8} />
              <p className="sp-fv-title">Smart Hospital Operations</p>
              <p className="sp-fv-sub">Real-Time. Reliable. Responsive.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BeyondHTM() {
  return (
    <section className="sp-beyond-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Integrated Capabilities</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Beyond Healthcare <span className="highlight">Technology</span>
        </h2>
        <p className="sp-services-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          Healthcare excellence requires more than well-managed equipment. It demands integrated
          expertise across planning, operations, and patient support.
        </p>
        <div className="sp-beyond-grid">
          {BEYOND_HTM.map((item, i) => (
            <div key={item.title} className="sp-beyond-card" data-animate=""
              style={{ transitionDelay: `${i * 0.12}s` }}>
              <span className="sp-beyond-icon">{item.icon}</span>
              <h3 className="sp-beyond-title">{item.title}</h3>
              <p className="sp-beyond-sub">{item.sub}</p>
              <p className="sp-beyond-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HealthcareWhyCatalyst() {
  return (
    <section className="sp-why-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">The Catalyst Difference</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Why <span className="highlight">Catalyst</span>
        </h2>
        <div className="sp-why-grid">
          {WHY_CATALYST.map((item, i) => (
            <div key={item.title} className="sp-why-card sp-why-card--red" data-animate=""
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <CheckCircle size={22} className="sp-why-check sp-check--red" />
              <h3 className="sp-why-title">{item.title}</h3>
              <p className="sp-why-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HealthcareClosing() {
  return (
    <section className="sp-closing-section sp-closing--red">
      <div className="container">
        <div className="sp-closing-inner" data-animate="">
          <h2 className="sp-closing-title">
            Supporting Better Care Through{' '}
            <span className="highlight">Integrated Healthcare Solutions</span>
          </h2>
          <p className="sp-closing-body">
            Healthcare performs at its best when technology, infrastructure, and operational
            services work as one. By bringing together Healthcare Technology Management,
            Hospital Consulting, Healthcare Projects, and Integrated Food & Facility Management,
            Catalyst helps healthcare institutions create safer environments, strengthen clinical
            performance, and deliver exceptional care with confidence.
          </p>
          <div className="sp-closing-ctas">
            <a href="#services" className="btn-primary">Explore Healthcare Technology <ArrowRight size={16} /></a>
            <a href="/about" className="btn-outline">Speak with Our Healthcare Experts</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HealthcarePage() {
  useScrollReveal();
  return (
    <>
      <HealthcareHero />
      <HealthcareIntro />
      <HealthcareServices />
      <AssetManagementFeature />
      <BeyondHTM />
      <HealthcareWhyCatalyst />
      <HealthcareClosing />
      <Footer />
    </>
  );
}

