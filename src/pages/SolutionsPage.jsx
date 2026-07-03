import { Utensils, Building2, Zap, Activity, Users, CheckCircle, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const SOLUTIONS = [
  {
    Icon: Utensils,
    title: 'Food Services',
    color: '#3a7a48',
    colorBg: 'linear-gradient(135deg, #468b55 0%, #3a7a48 100%)',
    tagline: 'Nourishing Experiences. Enabling Performance.',
    desc: 'Food has the power to shape experiences far beyond the dining table. It influences wellbeing, productivity, collaboration, recovery, and everyday engagement. We partner with organizations to design food environments that combine nutrition, hospitality, operational excellence, and innovation.',
    highlights: [
      'Workplace & industrial dining',
      'Patient & healthcare nutrition',
      'Educational institution catering',
      'Cafeterias, food courts & QSR concepts',
      'Events & conference catering',
      'Guest house dining management',
    ],
    image: '/greek_salad.png'
  },
  {
    Icon: Building2,
    title: 'Integrated Facilities Management',
    color: '#004070',
    colorBg: 'linear-gradient(135deg, #005191 0%, #003a6b 100%)',
    tagline: 'Creating Environments That Perform Effortlessly.',
    desc: 'A well-managed facility shapes first impressions, strengthens productivity, protects assets, and enhances every experience within it. By combining operational expertise, smart technology, and a hospitality-driven mindset, we deliver environments that are safe, efficient, welcoming, and ready for a rapidly evolving world.',
    highlights: [
      'Integrated facility management',
      'Housekeeping & cleaning services',
      'Commercial property management',
      'Industrial & healthcare facility management',
      'Technical & engineering support services',
      'Smart facility operations & digital audits',
    ],
    image: '/Gemini_Generated_Image_f8mt7nf8mt7nf8mt.png'
  },
  {
    Icon: Zap,
    title: 'Infrastructure Solutions',
    color: '#1a5c30',
    colorBg: 'linear-gradient(135deg, #27ae60 0%, #1a8a4a 100%)',
    tagline: 'Building Foundations for Progress. Delivering Infrastructure That Endures.',
    desc: 'Infrastructure is more than construction — it is the foundation of growth, operational excellence, and long-term success. We bring together engineering expertise, disciplined project execution, and practical insight to develop infrastructure that is functional, resilient, and built for the future.',
    highlights: [
      'Construction services',
      'Industrial & commercial infrastructure',
      'Healthcare & institutional infrastructure',
      'Interior fit-outs & renovation',
      'Project management',
      'MEP engineering & commissioning',
    ],
    image: '/sus.png'
  },
  {
    Icon: Activity,
    title: 'Healthcare Technology Management',
    color: '#a93226',
    colorBg: 'linear-gradient(135deg, #c0392b 0%, #a93226 100%)',
    tagline: 'Technology That Supports Better Care. Expertise That Strengthens Every Hospital.',
    desc: 'Exceptional healthcare depends on technology that is available, reliable, and expertly managed throughout its lifecycle. We partner with healthcare institutions to optimize medical technology, improve operational efficiency, and support clinical teams with intelligent Healthcare Technology Management services.',
    highlights: [
      'Medical asset management',
      'Complaint management & rapid response',
      'Preventive & corrective maintenance',
      'Clinical engineering support',
      'Hospital consulting & advisory',
      'Healthcare project execution',
    ],
    image: '/Gemini_Generated_Image_f8mt7nf8mt7nf8mt.png'
  },
  {
    Icon: Users,
    title: 'Workforce Solutions',
    color: '#6c3483',
    colorBg: 'linear-gradient(135deg, #8e44ad 0%, #6c3483 100%)',
    tagline: 'Building Capable Teams. Strengthening Business Performance.',
    desc: 'Behind every successful organization is a workforce equipped to adapt, perform, and grow. We partner with organizations to develop workforce solutions that align with business objectives, operational demands, and long-term growth — from sourcing skilled professionals to managing payroll and compliance.',
    highlights: [
      'Permanent staffing',
      'Temporary & contract staffing',
      'Industrial & corporate staffing',
      'Workforce planning & strategy',
      'Payroll & compliance management',
      'Recruitment process support',
    ],
    image: '/Gemini_Generated_Image_fiig9gfiig9gfiig.png'
  },
];

const STICKY_TOP = 80; // px offset from top for each stacked card

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function SolutionsPage() {
  useScrollReveal();

  return (
    <>
      {/* ── HERO ── */}
      <section className="solutions-hero">
        <Navbar />
        <div className="container">
          <div className="sh-content" data-animate>
            <span className="section-eyebrow">Our Solutions</span>
            <h1 className="sh-title">
              Solutions Designed Around <span className="highlight">Outcomes</span>
            </h1>
            <div className="sh-body">
              <p>
                Every organization operates within a complex ecosystem of spaces,
                infrastructure, technology, operations, and experiences.
              </p>
              <p>
                When these elements work in harmony, performance improves, environments
                become more resilient, and meaningful outcomes follow.
              </p>
              <p>
                Catalyst brings together specialized expertise, operational excellence,
                and innovation to create integrated solutions that strengthen organizations,
                elevate experiences, and enable sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY STRIP ── */}
      <div className="solutions-philosophy" data-animate>
        <div className="container">
          <p className="sp-quote">
            Because the true measure of a solution is not what it delivers —{' '}
            <strong>it's the impact it creates.</strong>
          </p>
        </div>
      </div>

      {/* ── SOLUTIONS STICKY STACK ── */}
      <section className="sol-sticky-stack-section">
        {SOLUTIONS.map((sol, i) => (
          <div
            key={sol.title}
            className="sol-sticky-wrapper"
            style={{ top: `${STICKY_TOP + i * 16}px` }}
          >
            <div
              className="sol-sticky-card"
              style={{ background: sol.colorBg }}
            >
              {/* Number */}
              <span className="ssc-number">0{i + 1}</span>

              {/* Left: text */}
              <div className="ssc-left">
                <div className="ssc-icon-wrap">
                  <sol.Icon size={32} strokeWidth={1.5} />
                </div>
                <h2 className="ssc-title">{sol.title}</h2>

                <div className="ssc-included">
                  <Sparkles size={22} />
                  <h3>What's Included?</h3>
                </div>

                <p className="ssc-desc">{sol.desc}</p>

                <ul className="ssc-highlights">
                  {sol.highlights.map((h, idx) => (
                    <li key={idx}>
                      <CheckCircle size={17} strokeWidth={2.2} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: image */}
              <div
                className="ssc-image"
                style={{ backgroundImage: `url('${sol.image}')` }}
              />
            </div>
          </div>
        ))}
      </section>

      {/* ── CATALYST ADVANTAGE ── */}
      <section className="cat-advantage-section">
        <div className="container">
          <div className="caa-header" data-animate>
            <span className="section-eyebrow">The Catalyst Advantage</span>
            <h2 className="caa-title">
              One Vision. Multiple Capabilities.{' '}
              <span className="highlight">Shared Impact.</span>
            </h2>
            <p className="caa-lead">
              What makes Catalyst different is not the breadth of our solutions.
              <br />
              It is the way they come together.
            </p>
            <p className="caa-body">
              By integrating expertise across diverse operational environments, we help
              organizations simplify complexity, improve consistency, and create greater
              value across their ecosystem.
            </p>
          </div>

          <div className="caa-pillars" data-animate>
            {[
              { label: 'Integrated Thinking',           icon: '⬡' },
              { label: 'Operational Excellence',        icon: '◈' },
              { label: 'Technology-Driven Innovation',  icon: '⬢' },
              { label: 'Sustainable Practices',         icon: '◉' },
              { label: 'Scalable Delivery',             icon: '⬟' },
              { label: 'Measurable Outcomes',           icon: '◆' },
            ].map(({ label, icon }) => (
              <div key={label} className="caa-pillar">
                <span className="caa-pillar-icon">{icon}</span>
                <span className="caa-pillar-label">{label}</span>
              </div>
            ))}
          </div>

          <div className="caa-closing" data-animate>
            <p className="caa-closing-eyebrow">Closing Statement</p>
            <p className="caa-closing-quote">
              Every environment has the potential to achieve more.
            </p>
            <p className="caa-closing-sub">We help unlock it.</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
