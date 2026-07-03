import { Users, Target, Lightbulb, CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const STAFFING_SERVICES = [
  {
    title: 'Permanent Staffing',
    desc: 'Connecting organisations with skilled professionals who align with business goals, culture, and long-term growth strategies.',
    icon: '👔',
  },
  {
    title: 'Temporary & Contract Staffing',
    desc: 'Flexible workforce solutions that help businesses scale operations, manage seasonal demand, and support project-based requirements with confidence.',
    icon: '📋',
  },
  {
    title: 'Industrial Staffing',
    desc: 'Reliable staffing support for manufacturing, engineering, pharmaceuticals, automotive, chemical, and power industries where operational continuity is critical.',
    icon: '🏭',
  },
  {
    title: 'Corporate Staffing',
    desc: 'Professional talent for administrative, technical, operational, and leadership functions across diverse business environments.',
    icon: '🏢',
  },
  {
    title: 'Workforce Planning',
    desc: 'Strategic resource planning that aligns workforce capabilities with evolving business priorities, ensuring the right skills are available at the right time.',
    icon: '📊',
  },
  {
    title: 'Payroll & Compliance Management',
    desc: 'Comprehensive payroll administration and statutory compliance services that simplify workforce management while reducing administrative complexity.',
    icon: '✅',
  },
  {
    title: 'Recruitment Process Support',
    desc: 'Structured hiring processes that streamline talent acquisition, improve candidate experience, and accelerate workforce onboarding.',
    icon: '🔍',
  },
];

const WHY_CATALYST = [
  {
    title: 'Strategic Workforce Partnership',
    desc: 'We work alongside organisations to understand business priorities and build workforce strategies that support long-term success.',
  },
  {
    title: 'Industry-Focused Expertise',
    desc: 'Our understanding of diverse industries enables us to identify professionals with the skills and experience required for specialised operational environments.',
  },
  {
    title: 'Compliance with Confidence',
    desc: 'Robust payroll administration and statutory compliance processes help organisations manage workforce responsibilities with accuracy and transparency.',
  },
  {
    title: 'Flexible Workforce Models',
    desc: 'Scalable staffing solutions adapt to changing business needs, supporting everything from project-based hiring to long-term workforce expansion.',
  },
  {
    title: 'Quality-Driven Talent Acquisition',
    desc: 'A structured recruitment approach emphasises capability, cultural alignment, and long-term value rather than simply filling vacancies.',
  },
  {
    title: 'Long-Term Workforce Value',
    desc: 'Every engagement is built around strengthening workforce capability, supporting business continuity, and creating lasting organisational impact.',
  },
];

const INDUSTRIES = [
  'Corporate Offices', 'IT & ITeS', 'Healthcare', 'Manufacturing',
  'Automobiles', 'Heavy Engineering', 'Pharmaceuticals', 'Chemical & Ceramics',
  'Power & Energy', 'Educational Institutions', 'Commercial Facilities',
  'Infrastructure Projects', 'Industrial Operations',
];

/* ─────────────────────────────────────────────
   SECTIONS
───────────────────────────────────────────── */
function WorkforceHero() {
  return (
    <section className="sp-hero sp-hero--purple">
      <Navbar />
      <div className="container">
        <div className="sp-hero-content" data-animate="">
          <div className="sp-hero-icon sp-icon--purple">
            <Users size={36} strokeWidth={1.4} />
          </div>
          <p className="section-eyebrow">Workforce Solutions</p>
          <h1 className="sp-hero-title">
            Building Capable Teams.{' '}
            <span className="highlight">Strengthening Business Performance.</span>
          </h1>
          <p className="sp-hero-sub">Build Teams Ready for What's Next</p>
          <div className="sp-hero-ctas">
            <a href="#services" className="btn-primary">Explore Staffing Solutions <ArrowRight size={16} /></a>
            <a href="#contact" className="btn-outline">Connect with Our Workforce Experts</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkforceIntro() {
  return (
    <section className="sp-intro-section">
      <div className="container">
        <div className="sp-intro-grid">
          <div className="sp-intro-text" data-animate="">
            <p className="section-eyebrow">Why Workforce Strategy Matters</p>
            <h2 className="section-title">
              A Strong Workforce Is Your{' '}
              <span className="highlight">Greatest Advantage</span>
            </h2>
            <p className="sp-intro-lead">
              Behind every successful organisation is a workforce equipped to adapt, perform,
              and grow.
            </p>
            <p className="sp-intro-body">
              As businesses evolve, finding the right talent is only part of the equation.
              Sustaining productivity, ensuring compliance, and building workforce resilience
              require a strategic approach that goes beyond traditional staffing.
            </p>
            <p className="sp-intro-body">
              At Catalyst, we partner with organisations to develop workforce solutions that
              align with business objectives, operational demands, and long-term growth — from
              sourcing skilled professionals to managing workforce administration and compliance.
            </p>
            <p className="sp-intro-body">
              The right skills, deployed at the right time, improve operational efficiency,
              strengthen customer experiences, and support sustainable growth. Strategic
              workforce planning creates stability, reduces business risk, and enables
              organisations to respond confidently to changing market demands.
            </p>
          </div>
          <div className="sp-intro-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            <div className="sp-intro-img-wrap">
              <img src="/Gemini_Generated_Image_fiig9gfiig9gfiig.png" alt="Catalyst Workforce Solutions" className="sp-intro-img" />
              <div className="sp-intro-badge sp-badge--purple">
                <span className="spb-num">7</span>
                <span className="spb-txt">Staffing Solutions</span>
              </div>
              <div className="sp-intro-badge sp-badge--light sp-badge--top">
                <span className="spb-num">13+</span>
                <span className="spb-txt">Industries Supported</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StaffingServices() {
  return (
    <section className="sp-services-section" id="services">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">What We Offer</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Our Staffing <span className="highlight">Solutions</span>
        </h2>
        <p className="sp-services-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          From permanent hiring and contract staffing to workforce planning and payroll
          compliance, our solutions are designed to build and sustain high-performing teams.
        </p>
        <div className="sp-services-grid">
          {STAFFING_SERVICES.map((svc, i) => (
            <div key={svc.title} className="sp-svc-card sp-svc-card--purple" data-animate=""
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

function WorkforcePlanningFeature() {
  return (
    <section className="sp-feature-section sp-feature--dark-purple">
      <div className="container">
        <div className="sp-feature-inner" data-animate="">
          <div className="sp-feature-left">
            <span className="sp-feature-badge">Strategic Planning</span>
            <h2 className="sp-feature-title">Planning Today for Tomorrow's Workforce</h2>
            <p className="sp-feature-sub">Confidence in Every Process</p>
            <p className="sp-feature-body">
              Business priorities change, markets evolve, and workforce requirements continue
              to grow more specialised. Catalyst helps organisations anticipate these changes
              through strategic workforce planning that combines skill mapping, resource
              forecasting, and deployment strategies with long-term business objectives.
            </p>
            <p className="sp-feature-body">
              Managing a workforce extends far beyond recruitment. Accurate payroll, statutory
              compliance, documentation, and regulatory requirements all contribute to a
              well-governed organisation. Catalyst simplifies workforce administration through
              structured payroll management and compliance support, helping businesses reduce
              risk and maintain confidence in every stage of the employee lifecycle.
            </p>
            <p className="sp-feature-body" style={{ fontStyle: 'italic', opacity: 0.8 }}>
              The strongest organisations don't simply hire talent — they plan for capability.
            </p>
            <div className="sp-feature-tags">
              {['Skill Mapping', 'Resource Forecasting', 'Payroll Management', 'Statutory Compliance'].map(t => (
                <span key={t} className="sp-feature-tag sp-ftag--purple">
                  <CheckCircle size={13} strokeWidth={2.5} />{t}
                </span>
              ))}
            </div>
          </div>
          <div className="sp-feature-right">
            <div className="sp-feature-visual sp-fv--purple">
              <Target size={64} strokeWidth={0.8} />
              <p className="sp-fv-title">Workforce Strategy</p>
              <p className="sp-fv-sub">Plan. Deploy. Perform.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FutureReadyTeams() {
  return (
    <section className="sp-innovation-section">
      <div className="container">
        <div className="sp-inno-grid">
          <div className="sp-inno-text" data-animate="">
            <div className="sp-inno-icon-wrap sp-icon--purple"><TrendingUp size={28} strokeWidth={1.5} /></div>
            <p className="section-eyebrow">Building Future-Ready Teams</p>
            <h2 className="section-title">
              Preparing Organisations for the{' '}
              <span className="highlight">Future of Work</span>
            </h2>
            <p className="sp-inno-body">
              Workplaces continue to evolve, bringing new expectations, emerging skill requirements,
              and changing ways of working. Catalyst embraces modern recruitment practices,
              skill-based assessments, workforce insights, and continuous capability development
              to help organisations remain prepared for tomorrow's challenges.
            </p>
            <p className="sp-inno-body">
              By combining industry expertise with a forward-looking approach, we help businesses
              build adaptable teams that are ready to perform in a dynamic and competitive
              environment.
            </p>
            <p className="sp-inno-quote">
              Future-ready organisations begin with future-ready teams.
            </p>
          </div>
          <div className="sp-inno-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            {['Modern Recruitment', 'Skill-Based Assessments', 'Workforce Insights', 'Capability Development', 'Adaptive Teams', 'Industry Expertise'].map((item, i) => (
              <div key={item} className="sp-inno-node sp-inno-node--purple" style={{ animationDelay: `${i * 0.15}s` }}>
                <Lightbulb size={14} strokeWidth={2} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkforceIndustries() {
  return (
    <section className="sp-industries-section sp-industries--light">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Sector Reach</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Industries We <span className="highlight">Support</span>
        </h2>
        <p className="sp-ind-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          Every industry has unique workforce challenges. Our staffing solutions are tailored
          to meet the operational, technical, and compliance requirements of diverse sectors.
        </p>
        <div className="sp-ind-grid" data-animate="" style={{ transitionDelay: '0.2s' }}>
          {INDUSTRIES.map(ind => (
            <div key={ind} className="sp-ind-tag sp-ind-tag--purple">
              <span className="sp-ind-dot sp-dot--purple" />{ind}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkforceWhyCatalyst() {
  return (
    <section className="sp-why-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">The Catalyst Difference</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Why <span className="highlight">Catalyst</span>
        </h2>
        <div className="sp-why-grid">
          {WHY_CATALYST.map((item, i) => (
            <div key={item.title} className="sp-why-card sp-why-card--purple" data-animate=""
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <CheckCircle size={22} className="sp-why-check sp-check--purple" />
              <h3 className="sp-why-title">{item.title}</h3>
              <p className="sp-why-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkforceClosing() {
  return (
    <section className="sp-closing-section sp-closing--purple">
      <div className="container">
        <div className="sp-closing-inner" data-animate="">
          <h2 className="sp-closing-title">
            Building Workforces That{' '}
            <span className="highlight">Drive Progress</span>
          </h2>
          <p className="sp-closing-body">
            The strength of an organisation lies in the capability of its workforce. Whether
            supporting large industrial operations, expanding corporate teams, or managing
            specialised talent requirements, Catalyst partners with organisations to build
            skilled, dependable, and future-ready workforces that contribute to sustained
            business performance and long-term success.
          </p>
          <div className="sp-closing-ctas">
            <a href="#services" className="btn-primary">Explore Staffing Solutions <ArrowRight size={16} /></a>
            <a href="/about" className="btn-outline">Connect with Our Workforce Experts</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function WorkforcePage() {
  useScrollReveal();
  return (
    <>
      <WorkforceHero />
      <WorkforceIntro />
      <StaffingServices />
      <WorkforcePlanningFeature />
      <FutureReadyTeams />
      <WorkforceIndustries />
      <WorkforceWhyCatalyst />
      <WorkforceClosing />
      <Footer />
    </>
  );
}

