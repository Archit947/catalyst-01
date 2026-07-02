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
    tagline: 'Nourishing people. Enriching communities.',
    desc: 'From corporate dining to institutional catering, we design and manage food service experiences that prioritize nutrition, quality, and sustainability — creating spaces where people genuinely want to eat.',
    highlights: [
      'Corporate & institutional catering',
      'Nutritional planning & menu design',
      'Food safety & compliance management',
      'Sustainable sourcing & waste reduction',
    ],
    image: '/greek_salad.png'
  },
  {
    Icon: Building2,
    title: 'Integrated Facilities Management',
    color: '#004070',
    colorBg: 'linear-gradient(135deg, #005191 0%, #003a6b 100%)',
    tagline: 'Spaces that work as hard as you do.',
    desc: 'We manage the full spectrum of facilities services — from cleaning and maintenance to security and energy management — so organizations can focus on their core purpose while we handle the rest.',
    highlights: [
      'Soft & hard services integration',
      'Preventive & corrective maintenance',
      'Energy efficiency & sustainability',
      'Compliance & risk management',
    ],
    image: '/Gemini_Generated_Image_f8mt7nf8mt7nf8mt.png'
  },
  {
    Icon: Zap,
    title: 'Infrastructure Solutions',
    color: '#1a5c30',
    colorBg: 'linear-gradient(135deg, #27ae60 0%, #1a8a4a 100%)',
    tagline: 'Building the backbone of performance.',
    desc: 'From MEP systems to specialized engineering services, we design, install, and maintain the critical infrastructure that keeps organizations running safely and efficiently.',
    highlights: [
      'MEP engineering & commissioning',
      'Civil & structural works',
      'Specialized technical installations',
      'Asset lifecycle management',
    ],
    image: '/sus.png'
  },
  {
    Icon: Activity,
    title: 'Healthcare Technology Management',
    color: '#a93226',
    colorBg: 'linear-gradient(135deg, #c0392b 0%, #a93226 100%)',
    tagline: 'Technology in service of care.',
    desc: 'We manage, maintain, and optimize biomedical and healthcare technology assets — ensuring clinical environments remain safe, compliant, and equipped to deliver the highest standard of patient care.',
    highlights: [
      'Biomedical equipment management',
      'Clinical technology lifecycle support',
      'Regulatory compliance & accreditation',
      'Emergency service & calibration',
    ],
    image: '/Gemini_Generated_Image_f8mt7nf8mt7nf8mt.png'
  },
  {
    Icon: Users,
    title: 'Workforce Solutions',
    color: '#6c3483',
    colorBg: 'linear-gradient(135deg, #8e44ad 0%, #6c3483 100%)',
    tagline: 'The right people. In the right place.',
    desc: 'We connect organizations with skilled, vetted talent across service industries — providing flexible workforce solutions that scale with demand, reduce overhead, and uphold service excellence.',
    highlights: [
      'Managed staffing & outsourcing',
      'Training & workforce development',
      'Performance management systems',
      'Compliance & HR administration',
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
