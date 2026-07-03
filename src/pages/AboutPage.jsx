import {
  MapPin, Users, Handshake, Utensils, Building2,
  Eye, Target, ShieldCheck, Heart, Star, Lightbulb, Leaf, CheckCircle,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Galaxy from '../components/Galaxy';
import aboutHeroBg from '../assets/about us.png';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const FOOTPRINT_STATS = [
  { Icon: MapPin, num: 'XX+', label: 'Locations', desc: 'Supporting diverse industries through integrated service excellence.' },
  { Icon: Users, num: 'XX,XXX+', label: 'Workforce', desc: 'Delivering expertise, care, and commitment every day.' },
  { Icon: Handshake, num: 'XX+', label: 'Client Partnerships', desc: 'Built on trust, performance, and shared success.' },
  { Icon: Utensils, num: 'XX M+', label: 'Meals Served', desc: 'Nourishing communities and workplaces.' },
  { Icon: Building2, num: 'XX M+', label: 'Sq. Ft. Managed', desc: 'Creating safe, efficient, and future-ready spaces.' },
];

import { InteractiveTravelCard } from '../components/ui/3d-card';

const LEADERS = [
  { name: '[Ram Mankari]', role: 'Chairman & Managing Director', quote: '"Insert personal leadership quote/strength here."', image: 'https://www.catalystsolutions.eco/wp-content/uploads/2023/06/1-Ram-Mankari.png', featured: true },
  { name: '[Dinesh Lamsal]', role: 'Chief Executive Officer', quote: '', image: 'https://www.catalystsolutions.eco/wp-content/uploads/2023/06/2-Dinesh-Lamsal.jpg' },
  { name: '[Sachin Desai]', role: 'Chief Human Resource Officer', quote: '', image: 'https://www.catalystsolutions.eco/wp-content/uploads/2023/06/6-Sachin-Desai.png' },
  { name: '[Parimal Dabhade]', role: 'Chief Financial Officer', quote: '', image: 'https://www.catalystsolutions.eco/wp-content/uploads/2023/06/5-Parimal-Dabhade.png' },
  { name: '[Tarun Malik]', role: 'Director – IFM', quote: '', image: 'https://www.catalystsolutions.eco/wp-content/uploads/2023/09/Tarun.pic-PP.jpg' },
  { name: '[Sontosh Lal]', role: 'Chief Business Officer – IFM', quote: '', image: 'https://www.catalystsolutions.eco/wp-content/uploads/2026/06/santosh-1.png' },
  { name: '[Sanker Sreedharan]', role: 'Director – Human Capital & Workforce Solutions', quote: '', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop' },
  { name: '[Sudeep Suren]', role: 'Vice President – Food Solutions', quote: '', image: 'https://www.catalystsolutions.eco/wp-content/uploads/2024/06/sudeep.jpg' },
];

const CORE_VALUES = [
  { Icon: ShieldCheck, name: 'Integrity', color: '#005191', iconBg: 'rgba(0,81,145,0.11)', desc: 'Act with honesty, transparency, and accountability in everything we do.' },
  { Icon: Heart, name: 'Care', color: '#e74c3c', iconBg: 'rgba(231,76,60,0.10)', desc: 'Prioritize the well-being of people and create experiences that make a meaningful difference.' },
  { Icon: Star, name: 'Excellence', color: '#f0b454', iconBg: 'rgba(240,180,84,0.14)', desc: 'Continuously improve our services, processes, and performance standards.' },
  { Icon: Lightbulb, name: 'Innovation', color: '#7c3aed', iconBg: 'rgba(124,58,237,0.11)', desc: 'Embrace new ideas, technologies, and approaches that create better outcomes.' },
  { Icon: Leaf, name: 'Responsibility', color: '#288821', iconBg: 'rgba(40,136,33,0.11)', desc: 'Commitment to sustainability, ethical business practices, and creating positive impact for future generations.' },
];

const DIFFERENTIATORS = [
  'Integrated Thinking',
  'Designed Around Outcomes',
  'Innovation That Solves Real Challenges',
  'Operational Excellence at Every Scale',
  'National Reach with Local Understanding',
  'Sustainability Embedded by Design',
  'Trusted Partnerships Built for the Long Term',
  'Consistent Experiences Across Every Environment',
];

/* ─────────────────────────────────────────────
   SECTION: PAGE HERO
───────────────────────────────────────────── */
function AboutPageHero() {
  return (
    <section
      className="about-page-hero"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(10,14,30,0.72) 0%, rgba(10,14,30,0.55) 60%, rgba(10,14,30,0.82) 100%), url(${aboutHeroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Navbar />
      <div className="container">
        <div className="aph-content">
          <p className="section-eyebrow" data-animate="">Company Overview</p>
          <h1 className="aph-title" data-animate="" style={{ transitionDelay: '0.1s' }}>
            Every Great Experience Starts with the{' '}
            <span className="highlight">Right Environment</span>
          </h1>
          <div className="aph-body">
            <p data-animate="" style={{ transitionDelay: '0.2s' }}>
              Behind every productive workplace, every efficient facility, every well-managed
              healthcare institution, and every thriving community is an ecosystem designed
              to support people.
            </p>
            <p data-animate="" style={{ transitionDelay: '0.25s' }}>
              Catalyst delivers integrated solutions across facilities, food services, healthcare
              technology, infrastructure, and workforce management to help organizations perform
              at their best.
            </p>
            <p data-animate="" style={{ transitionDelay: '0.3s' }}>
              By aligning operational excellence with human wellbeing, we create environments
              that inspire confidence, comfort, safety, and growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: FOOTPRINT MAP + STATS
───────────────────────────────────────────── */
const MAP_DOTS = [
  { top: '28%', left: '22%' }, { top: '42%', left: '48%', main: true },
  { top: '18%', left: '63%' }, { top: '58%', left: '32%' },
  { top: '65%', left: '57%' }, { top: '35%', left: '73%' },
  { top: '50%', left: '16%' }, { top: '75%', left: '42%' },
];

function FootprintSection() {
  return (
    <section className="footprint-section">
      <div className="container">
        <div className="fp-header">
          <p className="section-eyebrow center" data-animate="">Our Presence</p>
          <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
            Growing Together <span className="highlight">Across Regions</span>
          </h2>
          <p className="fp-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
            Our footprint is built through meaningful partnerships, trusted relationships, and a
            shared commitment to excellence. Wherever we operate, our focus remains the same:
            creating environments that support people, strengthen organizations, and contribute
            to sustainable growth.
          </p>
        </div>

        {/* Map placeholder */}
        <div className="footprint-map-area" data-animate="">
          <div className="fmap-grid"></div>
          {MAP_DOTS.map((dot, i) => (
            <div
              key={i}
              className={`fmap-dot${dot.main ? ' fmap-dot--main' : ''}`}
              style={{ top: dot.top, left: dot.left, animationDelay: `${i * 0.35}s` }}
            />
          ))}
          <div className="fmap-overlay-text">
            <span className="fmap-label">India</span>
            <span className="fmap-sub">Our Home Base</span>
          </div>
          <p className="fmap-note">Footprint map coming soon</p>
        </div>

        {/* Stats row */}
        <div className="fp-stats">
          {FOOTPRINT_STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="fp-stat-card"
              data-animate=""
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="fp-stat-icon"><stat.Icon size={22} /></div>
              <span className="fp-stat-num">{stat.num}</span>
              <span className="fp-stat-label">{stat.label}</span>
              <p className="fp-stat-desc">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: VISION & MISSION
───────────────────────────────────────────── */
function VisionMission() {
  return (
    <section
      className="vm-section"
      style={{
        backgroundImage: "url('/background_02.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        borderRadius: "100px"
      }}
    >
      <div className="container">
        <div className="vm-grid">
          <div className="vm-card vm-card--vision" data-animate="">
            <h3 className="vm-label" style={{ fontSize: '30px' }}>Vision</h3>
            <p className="vm-text">
              To be the most trusted partner in creating environments that enhance well-being,
              inspire performance, and enable sustainable growth for organizations, communities,
              and future generations.
            </p>
          </div>
          <div className="vm-card vm-card--mission" data-animate="" style={{ transitionDelay: '0.15s' }}>
            <h3 className="vm-label" style={{ fontSize: '30px' }}>Mission</h3>
            <p className="vm-text">
              To deliver integrated solutions across food, facilities, infrastructure, workforce,
              and healthcare technology that create meaningful experiences, improve operational
              performance, and drive lasting impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: LEADERSHIP TEAM
───────────────────────────────────────────── */
function LeadershipSection() {
  return (
    <section className="leadership-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Our People</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Leading with <span className="highlight">Purpose.</span>{' '}
          Building with <span className="highlight">Vision.</span>
        </h2>
        <p className="leadership-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          At Catalyst, leadership is about more than managing businesses — it is about shaping
          environments where people, organizations, and communities can thrive. Our leadership
          team brings together diverse expertise across operations, infrastructure, food services,
          healthcare technology, workforce solutions, and business transformation. United by a
          shared commitment to innovation, excellence, and well-being, they guide Catalyst's
          journey toward building a more connected and sustainable future.
        </p>

        <p className="leadership-note" data-animate="" style={{ transitionDelay: '0.18s' }}>
        </p>

        <div
          className="leaders-grid"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "center",
            perspective: "1200px",
          }}
        >
          {LEADERS.map((leader, i) => (
            <div
              key={i}
              data-animate=""
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <InteractiveTravelCard
                title={leader.name}
                subtitle={leader.role}
                imageUrl={leader.image}
                actionText="Connect"
                href="#"
                onActionClick={() => { }}
              />
            </div>
          ))}
        </div>

        <p className="leadership-closing" data-animate="">
          Together, they are creating an ecosystem where{' '}
          <strong>performance and well-being go hand in hand.</strong>
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: WHAT DRIVES US
───────────────────────────────────────────── */
function WhatDrivesUs() {
  return (
    <section className="drives-section">
      <div className="container">
        <div className="drives-grid">
          <div className="drives-text">
            <p className="section-eyebrow" data-animate="">Our Purpose</p>
            <h2 className="drives-title" data-animate="" style={{ transitionDelay: '0.1s' }}>
              Building Better Futures Through{' '}
              <span className="highlight">Better Environments</span>
            </h2>
            <p className="drives-body" data-animate="" style={{ transitionDelay: '0.2s' }}>
              The world is changing rapidly. Organizations need partners who can help them navigate
              complexity while keeping people at the center of every decision.
            </p>
            <p className="drives-body" data-animate="" style={{ transitionDelay: '0.25s' }}>
              Catalyst's leadership team is committed to creating integrated ecosystems that connect
              food, facilities, infrastructure, healthcare technology, and workforce solutions into
              experiences that improve everyday life.
            </p>
            <blockquote className="drives-quote" data-animate="" style={{ transitionDelay: '0.3s' }}>
              "Leadership is not measured by what we build for ourselves — it is measured by the
              impact we create for others."
            </blockquote>
          </div>

          {/* Concentric-circle ecosystem visual */}
          <div className="drives-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            <div className="eco-diagram">
              <div className="eco-ring eco-ring--1"></div>
              <div className="eco-ring eco-ring--2"></div>
              <div className="eco-ring eco-ring--3"></div>
              <div className="eco-center">
                <span className="eco-center-name">Catalyst</span>
                <span className="eco-center-sub">Integrated Ecosystem</span>
              </div>
              {['Food', 'Facilities', 'Healthcare', 'Workforce', 'Infrastructure'].map((label, i) => {
                const angle = (i / 5) * 360 - 90;
                const rad = (angle * Math.PI) / 180;
                const r = 120;
                const x = 50 + (r / 2) * Math.cos(rad);
                const y = 50 + (r / 2) * Math.sin(rad);
                return (
                  <div
                    key={label}
                    className="eco-node"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    {label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: OUR JOURNEY
───────────────────────────────────────────── */
function OurJourney() {
  return (
    <section className="journey-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Our Story</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Our <span className="highlight">Journey</span>
        </h2>
        <div className="journey-body-wrap">
          <p className="journey-lead" data-animate="" style={{ transitionDelay: '0.15s' }}>
            Every journey leaves a mark. Ours is reflected in the lives we've touched,
            the environments we've transformed, and the partnerships we've built. As we grow,
            our purpose remains unchanged.
          </p>
          <p className="journey-body" data-animate="" style={{ transitionDelay: '0.2s' }}>
            Catalyst's journey has been shaped by growth, transformation, and a commitment to
            creating meaningful impact. From our roots in support services to becoming a trusted
            integrated solutions partner, we have continuously evolved to meet the changing needs
            of organizations, communities, and workplaces.
          </p>
          <p className="journey-body" data-animate="" style={{ transitionDelay: '0.25s' }}>
            Today, we bring together expertise across food, facilities, infrastructure, workforce,
            and healthcare technology to create environments where people thrive and performance
            flourishes.
          </p>
          <blockquote className="journey-quote" data-animate="" style={{ transitionDelay: '0.35s' }}>
            Creating a better everyday experience for people everywhere.
          </blockquote>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: CORE VALUES
───────────────────────────────────────────── */
function CoreValuesSection() {
  return (
    <section className="core-values-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">What We Stand For</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          The Values That <span className="highlight">Define Us</span>
        </h2>
        <p className="cval-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          At Catalyst, our values are more than guiding principles — they shape our culture,
          influence our decisions, and define the way we work with clients, employees, partners,
          and communities.
        </p>
        <div className="cval-grid">
          {CORE_VALUES.map((val, i) => (
            <div
              key={val.name}
              className="cval-card"
              data-animate=""
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="cval-icon-wrap" style={{ background: val.iconBg, color: val.color }}>
                <val.Icon size={26} />
              </div>
              <h3 className="cval-name" style={{ color: val.color }}>{val.name}</h3>
              <p className="cval-desc">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SECTION: WHY CATALYST
───────────────────────────────────────────── */
function WhyCatalyst() {
  return (
    <section className="why-section">
      <Galaxy
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}
        starSpeed={0.5}
        density={1}
        hueShift={140}
        speed={1}
        glowIntensity={0.3}
        saturation={0}
        mouseRepulsion
        repulsionStrength={2}
        twinkleIntensity={0.3}
        rotationSpeed={0.1}
        transparent
      />
      <div className="container why-content">
        <p className="section-eyebrow center">Why Choose Us</p>
        <h2 className="section-title center">
          Because Every Environment <span className="highlight">Shapes an Outcome</span>
        </h2>

        <div className="why-body">
          <p>
            The spaces we experience every day influence how we perform, connect, recover, grow,
            and succeed. Yet most organizations manage these environments through fragmented solutions.
          </p>
          <p>
            At Catalyst, we believe the greatest impact happens when everything works together
            seamlessly. By bringing expertise, innovation, and operational excellence under one
            integrated approach, we help create environments that are more intuitive, resilient,
            and future-ready.
          </p>
          <p>
            Our role goes beyond delivering services. We help organizations unlock the full potential
            of their environments — creating experiences that strengthen performance, inspire
            confidence, and generate lasting value.
          </p>
        </div>

        <h3 className="wsa-heading">What Sets Us Apart</h3>
        <div className="wsa-grid">
          {DIFFERENTIATORS.map((item, i) => (
            <div
              key={item}
              className="wsa-item"
              data-animate=""
              style={{ transitionDelay: `${(i % 4) * 0.1}s` }}
            >
              <CheckCircle size={18} className="wsa-check" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  useScrollReveal();
  return (
    <>
      <AboutPageHero />
      <FootprintSection />
      <VisionMission />
      <LeadershipSection />
      <WhatDrivesUs />
      <OurJourney />
      <CoreValuesSection />
      <WhyCatalyst />
      <Footer />
    </>
  );
}
