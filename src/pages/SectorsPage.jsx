import {
  GraduationCap, Briefcase, HeartPulse, Server, Zap, Star,
  CheckCircle,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/* ─────────────────────────────────────────────
   SECTOR DATA
───────────────────────────────────────────── */
const SECTORS = [
  {
    id: 'education',
    Icon: GraduationCap,
    color: '#7c3aed',
    colorBg: 'rgba(124,58,237,0.08)',
    colorBorder: 'rgba(124,58,237,0.25)',
    label: 'Education',
    title: 'Inspiring Environments Where Learning Flourishes',
    tagline: 'Education is shaped by more than classrooms — it flourishes in environments that spark curiosity, encourage collaboration, and inspire every learner to reach their potential.',
    body: [
      'As educational institutions evolve into vibrant learning communities, campuses must be safe, inclusive, sustainable, and designed to support both academic achievement and personal growth.',
      'At Catalyst, we partner with schools, universities, and educational campuses to create intelligent environments where people, infrastructure, and operations work seamlessly together. Through integrated facility management, technology-enabled operations, and sustainable practices, we enhance campus experiences, strengthen operational resilience, and create spaces where learning can thrive without interruption.',
      'By enabling healthier, safer, and future-ready campuses, we help institutions focus on what matters most — empowering minds, shaping futures, and creating lasting impact.',
    ],
    focusAreas: [
      'Campus Experience',
      'Student & Faculty Well-being',
      'Safety & Compliance',
      'Smart Campus Operations',
      'Operational Excellence',
      'Sustainability & Resource Efficiency',
      'Infrastructure Reliability',
      'Technology-Enabled Environments',
    ],
    closing: 'Supporting environments where curiosity grows, innovation thrives, and future leaders are shaped.',
  },
  {
    id: 'business',
    Icon: Briefcase,
    color: '#005191',
    colorBg: 'rgba(0,81,145,0.08)',
    colorBorder: 'rgba(0,81,145,0.25)',
    label: 'Business & Industry',
    title: 'Driving Productivity Through Smarter Work Environments',
    tagline: 'Behind every successful business is an environment that empowers people to perform with confidence.',
    body: [
      'Business success is shaped by more than strategy and technology — it depends on workplaces where people feel empowered, operations run seamlessly, and every environment is designed to perform. As organizations navigate digital transformation, evolving workforce expectations, and the pursuit of sustainable growth, the workplace has become a strategic driver of resilience, innovation, and long-term business performance.',
      'At Catalyst, we partner with businesses to create intelligent workplaces where people, infrastructure, and technology work together in harmony. Through integrated facility management, workplace hospitality, smart technologies, and operational excellence, we transform everyday environments into ecosystems that foster productivity, strengthen business continuity, and elevate employee well-being.',
      'Because when workplaces are healthier, safer, and more connected, businesses become more agile, resilient, and prepared for the future.',
    ],
    focusAreas: [
      'Workplace Experience',
      'Operational Excellence',
      'Smart Facility Management',
      'Business Continuity',
      'Safety & Compliance',
      'Energy & Resource Efficiency',
    ],
    industries: ['Automobiles', 'Heavy Engineering', 'Pharmaceuticals', 'Chemicals & Ceramics', 'Power & Utilities', 'IT & ITES'],
    closing: 'Supporting environments where people perform at their best and businesses grow with confidence.',
  },
  {
    id: 'healthcare',
    Icon: HeartPulse,
    color: '#e74c3c',
    colorBg: 'rgba(231,76,60,0.08)',
    colorBorder: 'rgba(231,76,60,0.25)',
    label: 'Healthcare',
    title: 'Creating Safer Environments Where Care Comes First',
    tagline: 'Healthcare is built on trust — where every interaction, every system, and every environment influences the quality of care.',
    body: [
      'At Catalyst, we believe exceptional care begins long before a patient meets a clinician. It starts with environments that are safe, resilient, and intelligently managed — empowering healthcare professionals to focus on what matters most: delivering outstanding patient care.',
      'By bringing together integrated facility management, hospitality, nutrition, hygiene, and technology-enabled operations, we create healthcare ecosystems that enhance patient well-being, strengthen clinical performance, and support operational excellence. Our multidisciplinary teams operate in line with globally recognized healthcare standards, including NABH and JCI guidelines, ensuring consistency, safety, and quality across every touchpoint.',
      'The result is a healthcare environment that is cleaner, safer, more efficient, and future-ready — enabling hospitals, clinics, laboratories, and healthcare campuses to deliver better outcomes while creating healthier experiences for every person who walks through their doors.',
    ],
    focusAreas: [
      'Clinical Support Environments',
      'Patient Experience',
      'Infection Prevention & Control',
      'Technology Reliability',
      'Safety & Compliance',
      'Operational Continuity',
      'Smart Healthcare Infrastructure',
      'Environmental Hygiene',
      'Asset & Infrastructure Reliability',
      'Workforce Well-being',
    ],
    closing: 'Supporting environments where care, trust, and excellence come together.',
  },
  {
    id: 'data-centres',
    Icon: Server,
    color: '#0ea5e9',
    colorBg: 'rgba(14,165,233,0.08)',
    colorBorder: 'rgba(14,165,233,0.25)',
    label: 'Data Centres',
    title: 'Engineered for the Moments That Cannot Pause',
    tagline: 'Data centres are the backbone of the digital economy, where uptime, reliability, and operational resilience are non-negotiable.',
    body: [
      'In a world where every transaction, connection, and innovation depends on uninterrupted digital infrastructure, data centres have become the heartbeat of modern business. Every second of uptime matters, demanding environments that deliver precision, resilience, and uncompromising reliability.',
      'At Catalyst, we partner with organizations to create intelligent, mission-critical environments where infrastructure performs flawlessly and operations remain uninterrupted. By integrating technical expertise, predictive maintenance, smart monitoring, and sustainable facility management, we help safeguard the systems that keep today\'s digital economy moving.',
      'Our proactive approach strengthens operational continuity, optimizes energy performance, and protects critical assets — enabling businesses to scale with confidence while maintaining the highest standards of safety, efficiency, and compliance.',
    ],
    focusAreas: [
      'Mission-Critical Operations',
      'Infrastructure Reliability',
      'Uptime & Business Continuity',
      'Thermal & Energy Optimization',
      'Smart Infrastructure Monitoring',
      'Predictive Maintenance',
      'Energy Efficiency & Sustainability',
      'Asset Lifecycle Management',
      'Safety & Compliance',
      'Risk & Resilience Management',
    ],
    industries: [
      'Enterprise Data Centres',
      'Hyperscale Facilities',
      'Colocation Data Centres',
      'Cloud Infrastructure Campuses',
      'Edge Data Centres',
      'Disaster Recovery Facilities',
    ],
    industriesLabel: 'Solutions For',
    closing: 'Because behind every always-on digital experience is an environment designed to perform without compromise.',
  },
  {
    id: 'energy',
    Icon: Zap,
    color: '#f59e0b',
    colorBg: 'rgba(245,158,11,0.08)',
    colorBorder: 'rgba(245,158,11,0.25)',
    label: 'Energy',
    title: 'Powering Progress Through Intelligent Energy Environments',
    tagline: 'Energy is the foundation of growth, connectivity, and economic development.',
    body: [
      'As the energy sector accelerates toward cleaner technologies, smarter infrastructure, and greater operational resilience, organizations need environments that are as reliable as the systems they support.',
      'Catalyst partners with energy providers, utilities, and industrial operations to create intelligent environments where safety, operational excellence, and sustainability work together seamlessly. By combining integrated facility management, technology-enabled operations, and infrastructure expertise, we help optimize critical assets, strengthen business continuity, and enhance workforce well-being across complex energy ecosystems.',
      'From conventional power generation to renewable energy facilities, our solutions are designed to improve operational performance, support regulatory compliance, and advance long-term environmental stewardship — creating resilient infrastructure that powers a more sustainable future.',
    ],
    focusAreas: [
      'Critical Infrastructure Management',
      'Operational Continuity',
      'Infrastructure Reliability',
      'Safety & Risk Management',
      'Energy Efficiency',
      'Environmental Stewardship',
      'Sustainable Operations',
      'Asset Performance',
      'Regulatory Compliance',
      'Workforce Well-being',
    ],
    closing: 'Supporting the systems that power industries, communities, and progress.',
  },
  {
    id: 'hospitality',
    Icon: Star,
    color: '#f0b454',
    colorBg: 'rgba(240,180,84,0.08)',
    colorBorder: 'rgba(240,180,84,0.25)',
    label: 'Hospitality',
    title: 'Creating Experiences Through Exceptional Service',
    tagline: 'Hospitality is not just about managing facilities — it is about creating experiences that leave a lasting impression.',
    body: [
      'We deliver integrated hospitality solutions that combine operational excellence with personalized service, ensuring every guest interaction is seamless, every facility is impeccably maintained, and every experience reflects professionalism and care.',
      'From corporate guest houses and accommodation management to front office operations, reception services, housekeeping, catering support, and back-office coordination, our experienced teams manage every aspect of hospitality with precision and consistency.',
      'Driven by standardized processes, trained professionals, and a commitment to service excellence, we help organizations elevate their hospitality standards while optimizing operational efficiency — becoming a trusted partner in delivering memorable hospitality experiences.',
    ],
    focusAreas: [
      'Corporate Hospitality & Guest House Management',
      'Front Office & Reception Management',
      'Guest Experience & Concierge Services',
      'Housekeeping & Hygiene Management',
      'Accommodation & Room Operations',
      'Catering, Pantry & Food Service Coordination',
      'Back Office Administration & Hospitality Support',
      'Facility Coordination & Asset Maintenance',
      'Vendor & Inventory Management',
      'Helpdesk & Guest Assistance Services',
      'Safety, Security & Compliance Management',
      'Hospitality Staffing & Service Training',
    ],
    closing: 'Creating environments where every guest feels welcomed, valued, and well cared for.',
  },
];

/* ─────────────────────────────────────────────
   SECTION: PAGE HERO
───────────────────────────────────────────── */
function SectorsHero() {
  return (
    <section className="sectors-page-hero">
      <Navbar />
      <div className="container">
        <div className="sph-content" data-animate="">
          <p className="section-eyebrow">Our Sectors</p>
          <h1 className="sph-title" style={{ transitionDelay: '0.1s' }}>
            Every Environment Has a Purpose.{' '}
            <span className="highlight">Every Purpose Deserves the Right Ecosystem.</span>
          </h1>
          <div className="sectors-hero-body" data-animate="" style={{ transitionDelay: '0.2s' }}>
            <p>No two environments are alike.</p>
            <p>
              A corporate workplace seeks productivity and collaboration. A hospital prioritizes
              care and reliability. An educational campus nurtures growth and discovery. A
              residential community values comfort and belonging.
            </p>
            <p>
              At Catalyst, we understand that every sector has unique challenges, expectations, and
              opportunities. Our approach combines deep operational expertise with an understanding
              of the experiences that define each environment.
            </p>
            <p className="sectors-hero-closing">
              Because the environments we shape today influence how people{' '}
              <strong>learn, work, heal, connect, and thrive</strong> tomorrow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: SECTOR BLOCK
───────────────────────────────────────────── */
function SectorBlock({ sector, index }) {
  const isEven = index % 2 === 0;
  return (
    <section
      className={`sector-block${isEven ? '' : ' sector-block--alt'}`}
      id={sector.id}
      style={{ '--sb-color': sector.color, '--sb-bg': sector.colorBg, '--sb-border': sector.colorBorder }}
    >
      <div className="container">
        <div className="sb-inner">

          {/* ── Left / Top: Text Content ── */}
          <div className="sb-text" data-animate="">

            {/* Label + Icon */}
            <div className="sb-eyebrow-row">
              <div className="sb-icon-wrap">
                <sector.Icon size={22} strokeWidth={1.8} />
              </div>
              <p className="section-eyebrow">{sector.label}</p>
            </div>

            <h2 className="sb-title" style={{ transitionDelay: '0.1s' }}>
              {sector.title}
            </h2>
            <p className="sb-tagline" style={{ transitionDelay: '0.15s' }}>
              {sector.tagline}
            </p>

            {sector.body.map((para, i) => (
              <p key={i} className="sb-body" style={{ transitionDelay: `${0.2 + i * 0.05}s` }}>
                {para}
              </p>
            ))}
          </div>

          {/* ── Right / Bottom: Focus Areas + Closing ── */}
          <div className="sb-aside" data-animate="" style={{ transitionDelay: '0.2s' }}>

            {/* Focus areas */}
            <div className="sb-focus-wrap">
              <h3 className="sb-focus-heading">Focus Areas</h3>
              <div className="sb-focus-chips">
                {sector.focusAreas.map(area => (
                  <span key={area} className="sb-chip">
                    <CheckCircle size={13} strokeWidth={2.5} />
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Industries / Solutions For (optional) */}
            {sector.industries && (
              <div className="sb-industries-wrap">
                <h3 className="sb-focus-heading">{sector.industriesLabel || 'Industries We Serve'}</h3>
                <div className="sb-industries">
                  {sector.industries.map(ind => (
                    <span key={ind} className="sb-industry-tag">{ind}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Closing quote */}
            <div className="sb-closing">
              <span className="sb-closing-bar" />
              <p className="sb-closing-text">{sector.closing}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: APPROACH CLOSING
───────────────────────────────────────────── */
function SectorsApproach() {
  return (
    <section className="sectors-approach-section">
      <div className="container">
        <div className="sa-content" data-animate="">
          <p className="section-eyebrow center">Our Approach Across Sectors</p>
          <h2 className="section-title center" style={{ transitionDelay: '0.1s' }}>
            Different Environments.{' '}
            <span className="highlight">One Philosophy.</span>
          </h2>
          <div className="sa-body">
            <p data-animate="" style={{ transitionDelay: '0.15s' }}>
              Every sector has its own challenges. Every environment has its own expectations.
              But one principle remains constant:
            </p>
            <p className="sa-principle" data-animate="" style={{ transitionDelay: '0.2s' }}>
              Great environments create better outcomes.
            </p>
            <p data-animate="" style={{ transitionDelay: '0.25s' }}>
              By combining operational excellence, innovation, sustainability, and a deep
              understanding of sector-specific needs, Catalyst helps organizations create
              environments that perform better, adapt faster, and deliver meaningful value
              over the long term.
            </p>
          </div>

          <div className="sa-cta" data-animate="" style={{ transitionDelay: '0.3s' }}>
            <a href="/solutions" className="btn-primary">Explore Our Solutions</a>
            <a href="/about" className="btn-outline">Learn About Catalyst</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PAGE EXPORT
───────────────────────────────────────────── */
export default function SectorsPage() {
  useScrollReveal();
  return (
    <>
      <SectorsHero />
      {SECTORS.map((sector, i) => (
        <SectorBlock key={sector.id} sector={sector} index={i} />
      ))}
      <SectorsApproach />
      <Footer />
    </>
  );
}
