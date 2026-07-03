import { Building2, Cpu, Lightbulb, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const FM_SERVICES = [
  {
    title: 'Integrated Facility Management',
    desc: 'A comprehensive approach that brings together people, processes, and technology to manage facilities with consistency, efficiency, and measurable performance.',
    icon: '🏢',
  },
  {
    title: 'Housekeeping Services',
    desc: 'Professional housekeeping programs that maintain hygiene, cleanliness, and presentation standards across corporate, healthcare, industrial, and institutional environments.',
    icon: '✨',
  },
  {
    title: 'Commercial Property Management',
    desc: 'Integrated management for commercial buildings and business parks, ensuring seamless operations, tenant satisfaction, compliance, and long-term asset value.',
    icon: '🏙️',
  },
  {
    title: 'Industrial Facility Management',
    desc: 'Reliable support for manufacturing plants, heavy engineering, automobile, pharmaceutical, chemical, and power industries with operations designed for demanding environments.',
    icon: '🏭',
  },
  {
    title: 'Healthcare Facility Management',
    desc: 'Specialized services that support infection prevention, regulatory compliance, patient comfort, and uninterrupted healthcare operations.',
    icon: '🏥',
  },
  {
    title: 'Educational Campus Management',
    desc: 'Safe, organized, and engaging campus environments that enhance learning experiences while maintaining high standards of cleanliness and operational efficiency.',
    icon: '🎓',
  },
  {
    title: 'Technical Support Services',
    desc: 'Preventive maintenance and engineering support that improve equipment reliability, reduce downtime, and optimize building performance.',
    icon: '⚙️',
  },
  {
    title: 'Business Support Services',
    desc: 'Front office, pantry, concierge, mailroom, and workplace support services that contribute to smooth day-to-day operations and exceptional visitor experiences.',
    icon: '🤝',
  },
];

const WHY_CATALYST = [
  {
    title: 'Operational Excellence',
    desc: 'Structured processes, trained teams, and performance-driven execution ensure facilities operate efficiently every day.',
  },
  {
    title: 'Commercial Property Expertise',
    desc: 'Specialized capabilities in managing commercial assets, enhancing tenant experiences, and maximizing operational value.',
  },
  {
    title: 'Technology-Enabled Operations',
    desc: 'Digital inspections, E-Cleaning Checklists, and real-time reporting bring greater visibility, consistency, and accountability.',
  },
  {
    title: 'Hospitality-Led Service Culture',
    desc: 'Every interaction is guided by professionalism, responsiveness, and attention to detail, creating welcoming and well-managed environments.',
  },
  {
    title: 'Skilled & Certified Teams',
    desc: 'Experienced professionals, continuous training, and standardized operating procedures ensure consistent service quality across every location.',
  },
  {
    title: 'Continuous Improvement',
    desc: 'Regular performance reviews, operational insights, and process enhancements help facilities evolve with changing business needs.',
  },
];

const INDUSTRIES = [
  'Commercial Properties', 'Corporate Offices', 'Business Parks', 'IT & ITeS',
  'Healthcare & Hospitals', 'Educational Institutions', 'Automobiles', 'Heavy Engineering',
  'Manufacturing', 'Pharmaceuticals', 'Chemical & Ceramics', 'Power & Energy',
  'Industrial Facilities', 'Residential Communities',
];

/* ─────────────────────────────────────────────
   SECTIONS
───────────────────────────────────────────── */
function FMHero() {
  return (
    <section className="sp-hero sp-hero--blue">
      <Navbar />
      <div className="container">
        <div className="sp-hero-content" data-animate="">
          <div className="sp-hero-icon sp-icon--blue">
            <Building2 size={36} strokeWidth={1.4} />
          </div>
          <p className="section-eyebrow">Integrated Facilities Management</p>
          <h1 className="sp-hero-title">
            Creating Environments That{' '}
            <span className="highlight">Perform Effortlessly</span>
          </h1>
          <p className="sp-hero-sub">Spaces That Perform. Experiences That Inspire.</p>
          <div className="sp-hero-ctas">
            <a href="#services" className="btn-primary">Explore Facility Management <ArrowRight size={16} /></a>
            <a href="#contact" className="btn-outline">Talk to Our FM Specialists</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FMIntro() {
  return (
    <section className="sp-intro-section">
      <div className="container">
        <div className="sp-intro-grid">
          <div className="sp-intro-text" data-animate="">
            <p className="section-eyebrow">Our Approach</p>
            <h2 className="section-title">
              A Strategic <span className="highlight">Function</span>, Not Just a Service
            </h2>
            <p className="sp-intro-lead">
              A well-managed facility does more than support daily operations — it shapes
              first impressions, strengthens productivity, protects assets, and enhances
              every experience within it.
            </p>
            <p className="sp-intro-body">
              At Catalyst, Facility Management is approached as a strategic function that
              keeps workplaces, healthcare facilities, industrial sites, educational campuses,
              and commercial properties operating at their best.
            </p>
            <p className="sp-intro-body">
              By combining operational expertise, smart technology, and a hospitality-driven
              mindset, we deliver environments that are safe, efficient, welcoming, and ready
              to meet the demands of a rapidly evolving world.
            </p>
          </div>
          <div className="sp-intro-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            <div className="sp-intro-img-wrap">
              <img src="/Gemini_Generated_Image_f8mt7nf8mt7nf8mt.png" alt="Catalyst Facilities Management" className="sp-intro-img" />
              <div className="sp-intro-badge sp-badge--blue">
                <span className="spb-num">8</span>
                <span className="spb-txt">Service Areas</span>
              </div>
              <div className="sp-intro-badge sp-badge--light sp-badge--top">
                <span className="spb-num">14+</span>
                <span className="spb-txt">Industries Served</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FMServices() {
  return (
    <section className="sp-services-section" id="services">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">What We Offer</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Our Facility Management <span className="highlight">Services</span>
        </h2>
        <p className="sp-services-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          From everyday cleaning and maintenance to specialised technical operations and
          commercial property management, our services span the full spectrum of facility needs.
        </p>
        <div className="sp-services-grid">
          {FM_SERVICES.map((svc, i) => (
            <div key={svc.title} className="sp-svc-card sp-svc-card--blue" data-animate=""
              style={{ transitionDelay: `${(i % 4) * 0.08}s` }}>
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

function SmartFacilities() {
  return (
    <section className="sp-feature-section sp-feature--dark-blue">
      <div className="container">
        <div className="sp-feature-inner" data-animate="">
          <div className="sp-feature-left">
            <span className="sp-feature-badge">Technology</span>
            <h2 className="sp-feature-title">Smart Facility Operations</h2>
            <p className="sp-feature-sub">Intelligence Behind Every Inspection</p>
            <p className="sp-feature-body">
              Consistency begins with visibility. Catalyst combines operational expertise with
              digital tools that simplify inspections, strengthen quality assurance, and improve
              service accountability.
            </p>
            <p className="sp-feature-body">
              Our <strong>E-Cleaning Checklist</strong>, digital audits, mobile inspections, and
              real-time reporting provide complete visibility into daily operations. This
              technology-driven approach enables faster response times, standardised service
              delivery, and measurable performance across every facility — helping organisations
              maintain consistently high standards with confidence.
            </p>
            <div className="sp-feature-tags">
              {['E-Cleaning Checklist', 'Digital Audits', 'Mobile Inspections', 'Real-Time Reporting'].map(t => (
                <span key={t} className="sp-feature-tag">
                  <CheckCircle size={13} strokeWidth={2.5} />{t}
                </span>
              ))}
            </div>
          </div>
          <div className="sp-feature-right">
            <div className="sp-feature-visual sp-fv--blue">
              <Cpu size={64} strokeWidth={0.8} />
              <p className="sp-fv-title">Digital-First FM</p>
              <p className="sp-fv-sub">Proactive. Transparent. Future-Ready.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CommercialProperty() {
  return (
    <section className="sp-highlight-section">
      <div className="container">
        <div className="sp-highlight-inner" data-animate="">
          <div className="sp-hl-icon sp-icon--blue"><Building2 size={28} strokeWidth={1.4} /></div>
          <h2 className="sp-hl-title">Commercial Property Management</h2>
          <p className="sp-hl-sub">Managing Properties. Enhancing Value.</p>
          <p className="sp-hl-body">
            Commercial properties require more than routine maintenance — they demand proactive
            management that balances operational efficiency, tenant satisfaction, regulatory
            compliance, and long-term asset performance.
          </p>
          <p className="sp-hl-body">
            Catalyst provides end-to-end property management for office towers, business parks,
            mixed-use developments, and corporate campuses, ensuring every facility operates
            smoothly while delivering an exceptional experience for occupants and visitors alike.
          </p>
          <blockquote className="sp-hl-quote">
            Efficient property management is measured not only by how buildings operate,
            but by how they are experienced every day.
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function FMInnovation() {
  return (
    <section className="sp-innovation-section">
      <div className="container">
        <div className="sp-inno-grid">
          <div className="sp-inno-text" data-animate="">
            <div className="sp-inno-icon-wrap sp-icon--blue"><Lightbulb size={28} strokeWidth={1.5} /></div>
            <p className="section-eyebrow">Innovation</p>
            <h2 className="section-title">
              Rethinking the Future of{' '}
              <span className="highlight">Facility Management</span>
            </h2>
            <p className="sp-inno-body">
              Innovation is embedded into the way we manage environments. From our
              <strong> E-Cleaning Checklist</strong> and digital quality inspections to smart
              workforce deployment and modern cleaning technologies, every process is designed
              to improve efficiency, consistency, and operational control.
            </p>
            <p className="sp-inno-body">
              By continuously refining workflows, adopting advanced equipment, and leveraging
              real-time operational insights, Catalyst delivers facility management that is
              proactive, transparent, and ready for the future.
            </p>
            <p className="sp-inno-quote">
              Innovation isn't about changing processes — it's about improving every experience
              those processes support.
            </p>
          </div>
          <div className="sp-inno-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            {['Digital Inspections', 'Smart Workforce', 'Modern Equipment', 'Real-Time Insights', 'Standardised SOPs', 'Proactive Planning'].map((item, i) => (
              <div key={item} className="sp-inno-node sp-inno-node--blue" style={{ animationDelay: `${i * 0.15}s` }}>
                <ShieldCheck size={15} strokeWidth={2} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FMIndustries() {
  return (
    <section className="sp-industries-section sp-industries--light">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Sector Reach</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Industries We <span className="highlight">Serve</span>
        </h2>
        <p className="sp-ind-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          Every industry operates differently. Our facility management programmes are tailored
          to the unique operational requirements of each environment.
        </p>
        <div className="sp-ind-grid" data-animate="" style={{ transitionDelay: '0.2s' }}>
          {INDUSTRIES.map(ind => (
            <div key={ind} className="sp-ind-tag sp-ind-tag--blue">
              <span className="sp-ind-dot sp-dot--blue" />{ind}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FMWhyCatalyst() {
  return (
    <section className="sp-why-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">The Catalyst Difference</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Why <span className="highlight">Catalyst</span>
        </h2>
        <div className="sp-why-grid">
          {WHY_CATALYST.map((item, i) => (
            <div key={item.title} className="sp-why-card sp-why-card--blue" data-animate=""
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <CheckCircle size={22} className="sp-why-check sp-check--blue" />
              <h3 className="sp-why-title">{item.title}</h3>
              <p className="sp-why-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FMClosing() {
  return (
    <section className="sp-closing-section sp-closing--blue">
      <div className="container">
        <div className="sp-closing-inner" data-animate="">
          <h2 className="sp-closing-title">
            Create Environments That{' '}
            <span className="highlight">Perform Every Day</span>
          </h2>
          <p className="sp-closing-body">
            Exceptional facilities don't happen by chance — they are the result of thoughtful
            planning, operational discipline, and a commitment to continuous improvement. Whether
            managing a corporate headquarters, a commercial property, a healthcare facility, or
            a large industrial campus, Catalyst partners with organisations to create environments
            that enhance operational performance, strengthen everyday experiences, and support
            long-term business success.
          </p>
          <div className="sp-closing-ctas">
            <a href="#services" className="btn-primary">Explore Facility Management <ArrowRight size={16} /></a>
            <a href="/about" className="btn-outline">Talk to Our FM Specialists</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function FacilitiesPage() {
  useScrollReveal();
  return (
    <>
      <FMHero />
      <FMIntro />
      <FMServices />
      <SmartFacilities />
      <CommercialProperty />
      <FMInnovation />
      <FMIndustries />
      <FMWhyCatalyst />
      <FMClosing />
      <Footer />
    </>
  );
}

