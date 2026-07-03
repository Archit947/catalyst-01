import { Zap, HardHat, Lightbulb, CheckCircle, ArrowRight, Wrench } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const INFRA_SERVICES = [
  {
    title: 'Construction Services',
    desc: 'Comprehensive construction solutions that combine engineering expertise, quality craftsmanship, and disciplined execution to deliver projects that are built to perform from day one.',
    icon: '🏗️',
  },
  {
    title: 'Industrial Infrastructure',
    desc: 'Infrastructure designed for manufacturing plants, heavy engineering, automobile, pharmaceutical, chemical, and power industries, supporting operational efficiency and long-term growth.',
    icon: '🏭',
  },
  {
    title: 'Commercial Infrastructure',
    desc: 'Modern office buildings, business parks, commercial spaces, and mixed-use developments designed to deliver functionality, efficiency, and exceptional user experiences.',
    icon: '🏢',
  },
  {
    title: 'Healthcare Infrastructure',
    desc: 'Specialised infrastructure for hospitals and healthcare facilities that supports clinical workflows, patient safety, and operational excellence.',
    icon: '🏥',
  },
  {
    title: 'Institutional Infrastructure',
    desc: 'Functional environments for educational institutions, research centres, and public facilities that encourage learning, collaboration, and community engagement.',
    icon: '🎓',
  },
  {
    title: 'Interior Fit-outs & Renovation',
    desc: 'Transforming existing spaces through thoughtful renovations, interior development, and modernisation that improve both functionality and aesthetics.',
    icon: '🛠️',
  },
  {
    title: 'Project Management',
    desc: 'End-to-end project coordination covering planning, execution, quality control, scheduling, and stakeholder management to ensure timely and efficient delivery.',
    icon: '📋',
  },
];

const WHY_CATALYST = [
  {
    title: 'Integrated Project Delivery',
    desc: 'From concept to completion, every stage is managed through a coordinated approach that ensures consistency, transparency, and accountability.',
  },
  {
    title: 'Engineering Expertise',
    desc: 'Experienced teams combine technical knowledge with practical execution to deliver infrastructure that performs reliably for years to come.',
  },
  {
    title: 'Quality & Safety',
    desc: 'Every project follows rigorous quality standards and safety practices, ensuring dependable outcomes without compromising execution.',
  },
  {
    title: 'Efficient Project Management',
    desc: 'Structured planning, proactive coordination, and disciplined monitoring keep projects aligned with timelines, budgets, and operational goals.',
  },
  {
    title: 'Collaborative Partnerships',
    desc: 'We work closely with stakeholders, consultants, and project teams to build lasting relationships founded on trust, communication, and shared success.',
  },
  {
    title: 'Future-Ready Thinking',
    desc: 'Our infrastructure is planned with adaptability in mind, supporting evolving operational requirements and long-term organisational growth.',
  },
];

const INDUSTRIES = [
  'Healthcare & Hospitals', 'Commercial Offices', 'Corporate Campuses',
  'Industrial Facilities', 'Manufacturing', 'Automobiles', 'Heavy Engineering',
  'Pharmaceuticals', 'Chemical & Ceramics', 'Power & Energy',
  'Educational Institutions', 'Hospitality', 'Mixed-Use Developments', 'Institutional Projects',
];

/* ─────────────────────────────────────────────
   SECTIONS
───────────────────────────────────────────── */
function InfraHero() {
  return (
    <section className="sp-hero sp-hero--green">
      <Navbar />
      <div className="container">
        <div className="sp-hero-content" data-animate="">
          <div className="sp-hero-icon sp-icon--green">
            <Zap size={36} strokeWidth={1.4} />
          </div>
          <p className="section-eyebrow">Infrastructure Solutions</p>
          <h1 className="sp-hero-title">
            Building Foundations for Progress.{' '}
            <span className="highlight">Delivering Infrastructure That Endures.</span>
          </h1>
          <p className="sp-hero-sub">Every project has the potential to shape how organisations operate, collaborate, and evolve.</p>
          <div className="sp-hero-ctas">
            <a href="#services" className="btn-primary">Explore Infrastructure Solutions <ArrowRight size={16} /></a>
            <a href="#contact" className="btn-outline">Start Your Next Project</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfraIntro() {
  return (
    <section className="sp-intro-section">
      <div className="container">
        <div className="sp-intro-grid">
          <div className="sp-intro-text" data-animate="">
            <p className="section-eyebrow">Why Infrastructure Matters</p>
            <h2 className="section-title">
              The Foundation of <span className="highlight">Growth & Performance</span>
            </h2>
            <p className="sp-intro-lead">
              Infrastructure is more than construction — it is the foundation of growth,
              operational excellence, and long-term success.
            </p>
            <p className="sp-intro-body">
              At Catalyst, we bring together engineering expertise, disciplined project execution,
              and practical insight to develop infrastructure that is functional, resilient, and
              built for the future. From industrial facilities and commercial developments to
              healthcare institutions and corporate campuses, our integrated approach ensures
              every project is delivered with precision, quality, and a clear focus on
              operational readiness.
            </p>
            <p className="sp-intro-body">
              Strong infrastructure creates more than physical spaces — it enables productivity,
              supports business continuity, and enhances the way organisations function every
              day. Thoughtfully executed projects improve efficiency, strengthen operational
              performance, and provide the flexibility to meet future demands with confidence.
            </p>
          </div>
          <div className="sp-intro-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            <div className="sp-intro-img-wrap">
              <img src="/sus.png" alt="Catalyst Infrastructure Solutions" className="sp-intro-img" />
              <div className="sp-intro-badge sp-badge--green">
                <span className="spb-num">7</span>
                <span className="spb-txt">Solution Areas</span>
              </div>
              <div className="sp-intro-badge sp-badge--light sp-badge--top">
                <span className="spb-num">14+</span>
                <span className="spb-txt">Industries Supported</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfraServices() {
  return (
    <section className="sp-services-section" id="services">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">What We Deliver</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Our Infrastructure <span className="highlight">Solutions</span>
        </h2>
        <p className="sp-services-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          From construction and fit-outs to project management and specialised infrastructure,
          we deliver end-to-end solutions built around your operational priorities.
        </p>
        <div className="sp-services-grid">
          {INFRA_SERVICES.map((svc, i) => (
            <div key={svc.title} className="sp-svc-card sp-svc-card--green" data-animate=""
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

function ConstructionFeature() {
  return (
    <section className="sp-feature-section sp-feature--dark-green">
      <div className="container">
        <div className="sp-feature-inner" data-animate="">
          <div className="sp-feature-left">
            <span className="sp-feature-badge sp-badge-green">Construction</span>
            <h2 className="sp-feature-title">Built with Precision. Delivered with Purpose.</h2>
            <p className="sp-feature-sub">Planning Every Detail. Managing Every Milestone.</p>
            <p className="sp-feature-body">
              Every successful project begins with careful planning and disciplined execution.
              Catalyst approaches construction with a focus on quality, safety, coordination,
              and operational readiness, ensuring each development is completed to the highest
              standards while meeting project timelines and business objectives.
            </p>
            <p className="sp-feature-body">
              Our project management approach integrates engineering coordination, design
              reviews, scheduling, vendor management, quality assurance, and progress monitoring
              into a seamless delivery framework. Through proactive planning and continuous
              collaboration, projects move forward with greater efficiency and consistent
              execution at every stage.
            </p>
            <p className="sp-feature-body" style={{ fontStyle: 'italic', opacity: 0.8 }}>
              Every structure is built not only to stand strong, but to perform with purpose.
            </p>
            <div className="sp-feature-tags">
              {['Quality Craftsmanship', 'Safety First', 'On-Time Delivery', 'End-to-End Management'].map(t => (
                <span key={t} className="sp-feature-tag sp-ftag--green">
                  <CheckCircle size={13} strokeWidth={2.5} />{t}
                </span>
              ))}
            </div>
          </div>
          <div className="sp-feature-right">
            <div className="sp-feature-visual sp-fv--green">
              <HardHat size={64} strokeWidth={0.8} />
              <p className="sp-fv-title">Engineering Excellence</p>
              <p className="sp-fv-sub">Concept to Completion</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfraInnovation() {
  return (
    <section className="sp-innovation-section">
      <div className="container">
        <div className="sp-inno-grid">
          <div className="sp-inno-text" data-animate="">
            <div className="sp-inno-icon-wrap sp-icon--green"><Lightbulb size={28} strokeWidth={1.5} /></div>
            <p className="section-eyebrow">Innovation</p>
            <h2 className="section-title">
              Engineering <span className="highlight">Smarter Infrastructure</span>
            </h2>
            <p className="sp-inno-body">
              Progress is driven by continuous improvement. Catalyst embraces modern construction
              methodologies, digital project monitoring, advanced planning tools, and efficient
              engineering practices to enhance project delivery and operational performance.
            </p>
            <p className="sp-inno-body">
              Innovation is reflected in streamlined workflows, collaborative execution, and
              practical solutions that improve quality, optimise resources, and create
              infrastructure capable of adapting to evolving business needs.
            </p>
            <p className="sp-inno-quote">
              Innovation transforms projects into infrastructure that delivers lasting value.
            </p>
          </div>
          <div className="sp-inno-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            {['Digital Monitoring', 'Advanced Planning', 'Modern Methods', 'Resource Optimisation', 'Quality Assurance', 'Future Adaptability'].map((item, i) => (
              <div key={item} className="sp-inno-node sp-inno-node--green" style={{ animationDelay: `${i * 0.15}s` }}>
                <Wrench size={14} strokeWidth={2} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function InfraIndustries() {
  return (
    <section className="sp-industries-section sp-industries--light">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Sector Reach</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Industries We <span className="highlight">Support</span>
        </h2>
        <p className="sp-ind-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          Every industry presents unique infrastructure requirements. Our expertise spans a
          diverse range of sectors, delivering projects tailored to operational priorities
          and future growth.
        </p>
        <div className="sp-ind-grid" data-animate="" style={{ transitionDelay: '0.2s' }}>
          {INDUSTRIES.map(ind => (
            <div key={ind} className="sp-ind-tag sp-ind-tag--green">
              <span className="sp-ind-dot sp-dot--green" />{ind}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfraWhyCatalyst() {
  return (
    <section className="sp-why-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">The Catalyst Difference</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Why <span className="highlight">Catalyst</span>
        </h2>
        <div className="sp-why-grid">
          {WHY_CATALYST.map((item, i) => (
            <div key={item.title} className="sp-why-card sp-why-card--green" data-animate=""
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <CheckCircle size={22} className="sp-why-check sp-check--green" />
              <h3 className="sp-why-title">{item.title}</h3>
              <p className="sp-why-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfraClosing() {
  return (
    <section className="sp-closing-section sp-closing--green">
      <div className="container">
        <div className="sp-closing-inner" data-animate="">
          <h2 className="sp-closing-title">
            Transforming Vision into{' '}
            <span className="highlight">Lasting Infrastructure</span>
          </h2>
          <p className="sp-closing-body">
            Great infrastructure is measured by the opportunities it enables long after
            construction is complete. Whether developing industrial facilities, commercial
            spaces, healthcare environments, or institutional campuses, Catalyst partners
            with organisations to deliver infrastructure that combines engineering excellence,
            operational efficiency, and enduring value.
          </p>
          <div className="sp-closing-ctas">
            <a href="#services" className="btn-primary">Explore Infrastructure Solutions <ArrowRight size={16} /></a>
            <a href="/about" className="btn-outline">Start Your Next Project</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function InfrastructurePage() {
  useScrollReveal();
  return (
    <>
      <InfraHero />
      <InfraIntro />
      <InfraServices />
      <ConstructionFeature />
      <InfraInnovation />
      <InfraIndustries />
      <InfraWhyCatalyst />
      <InfraClosing />
      <Footer />
    </>
  );
}

