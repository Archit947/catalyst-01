import { Utensils, ChefHat, Lightbulb, CheckCircle, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const FOOD_SOLUTIONS = [
  {
    title: 'Workplace Dining',
    desc: 'Contemporary dining programs that enhance employee wellbeing through diverse menus, healthy choices, and engaging workplace experiences.',
    icon: '🍽️',
  },
  {
    title: 'Industrial & Manufacturing Catering',
    desc: 'Reliable, high-volume catering designed for manufacturing plants, automobile facilities, heavy engineering, pharmaceuticals, chemical industries, and power sectors.',
    icon: '🏭',
  },
  {
    title: 'Patient Dining',
    desc: 'Nutrition-focused meal programs that support recovery while meeting clinical dietary requirements and the highest standards of food safety.',
    icon: '🏥',
  },
  {
    title: 'Educational Institutions',
    desc: 'Balanced, nutritious dining experiences for schools, colleges, and universities that promote healthy eating and student wellbeing.',
    icon: '🎓',
  },
  {
    title: 'Cafeterias & Food Courts',
    desc: 'Modern dining spaces offering multiple cuisines, café concepts, grab-and-go options, and flexible food experiences.',
    icon: '☕',
  },
  {
    title: 'Events & Conferences',
    desc: 'Professional catering services for conferences, corporate events, business meetings, and special occasions with seamless execution.',
    icon: '🎪',
  },
  {
    title: 'Guest House Management',
    desc: 'Complete dining and hospitality management designed to provide premium guest experiences with personalized service and quality cuisine.',
    icon: '🏨',
  },
];

const WHY_CATALYST = [
  {
    title: 'Tailored Food Programs',
    desc: 'Every dining solution is designed around operational needs, workforce preferences, and organizational culture.',
  },
  {
    title: 'Culinary Expertise',
    desc: 'Experienced chefs and nutrition professionals deliver meals that balance taste, nutrition, and consistency.',
  },
  {
    title: 'Technology-Enabled Operations',
    desc: 'Smart ordering, digital management, and operational insights improve efficiency and customer experience.',
  },
  {
    title: 'Quality & Food Safety',
    desc: 'Robust quality systems and hygiene standards ensure confidence in every meal served.',
  },
  {
    title: 'Scalable Delivery',
    desc: 'From executive dining to high-volume industrial catering, our operations adapt seamlessly to every environment.',
  },
  {
    title: 'Hospitality-Led Approach',
    desc: 'Every interaction is designed to create welcoming, engaging, and memorable dining experiences.',
  },
];

const INDUSTRIES = [
  'Automobiles', 'Heavy Engineering', 'Pharmaceuticals', 'Chemical & Ceramics',
  'Power & Energy', 'IT & ITeS', 'Corporate Workplaces',
  'Healthcare & Patient Dining', 'Educational Institutions',
];

/* ─────────────────────────────────────────────
   SECTIONS
───────────────────────────────────────────── */
function FoodHero() {
  return (
    <section className="fs-hero">
      <Navbar />
      <div className="container">
        <div className="fs-hero-content" data-animate="">
          <div className="fs-hero-icon">
            <Utensils size={36} strokeWidth={1.4} />
          </div>
          <p className="section-eyebrow">Food Services</p>
          <h1 className="fs-hero-title">
            Nourishing <span className="highlight">Experiences.</span><br />
            Enabling <span className="highlight">Performance.</span>
          </h1>
          <p className="fs-hero-sub">Dining Experiences That Nourish. Partnerships That Perform.</p>
          <div className="fs-hero-ctas">
            <a href="#solutions" className="btn-primary">Explore Food Solutions <ArrowRight size={16} /></a>
            <a href="#contact" className="btn-outline">Connect with Our Food Experts</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FoodIntro() {
  return (
    <section className="fs-intro-section">
      <div className="container">
        <div className="fs-intro-grid">
          <div className="fs-intro-text" data-animate="">
            <p className="section-eyebrow">Our Philosophy</p>
            <h2 className="section-title">
              Why <span className="highlight">Food Matters</span>
            </h2>
            <p className="fs-intro-lead">
              Food has the power to shape experiences far beyond the dining table. It influences
              wellbeing, productivity, collaboration, recovery, and everyday engagement.
            </p>
            <p className="fs-intro-body">
              At Catalyst, we partner with organizations to design food environments that combine
              nutrition, hospitality, operational excellence, and innovation. From corporate
              workplaces and industrial facilities to hospitals, educational institutions, and
              guest houses, every dining experience is thoughtfully managed to enhance
              satisfaction, efficiency, and long-term value.
            </p>
            <p className="fs-intro-body">
              Great food creates lasting impressions. It energizes workforces, supports patient
              recovery, enriches learning environments, and strengthens organizational culture.
              By combining quality ingredients, culinary expertise, smart operations, and
              exceptional hospitality, Catalyst transforms everyday dining into an experience
              that contributes to healthier, happier, and more engaged environments.
            </p>
          </div>
          <div className="fs-intro-visual" data-animate="" style={{ transitionDelay: '0.2s' }}>
            <div className="fs-intro-img-wrap">
              <img src="/greek_salad.png" alt="Catalyst food services" className="fs-intro-img" />
              <div className="fs-intro-badge fs-intro-badge--gold">
                <span className="fib-num">7</span>
                <span className="fib-txt">Dining Solutions</span>
              </div>
              <div className="fs-intro-badge fs-intro-badge--green">
                <span className="fib-num">9+</span>
                <span className="fib-txt">Industries Served</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FoodSolutions() {
  return (
    <section className="fs-solutions-section" id="solutions">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">What We Offer</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Our Food <span className="highlight">Solutions</span>
        </h2>
        <p className="fs-solutions-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          From everyday workplace cafeterias to specialized patient dining, we design and
          manage food environments tailored to the unique needs of every organization.
        </p>
        <div className="fs-solutions-grid">
          {FOOD_SOLUTIONS.map((sol, i) => (
            <div
              key={sol.title}
              className="fs-sol-card"
              data-animate=""
              style={{ transitionDelay: `${(i % 4) * 0.08}s` }}
            >
              <span className="fs-sol-icon">{sol.icon}</span>
              <h3 className="fs-sol-title">{sol.title}</h3>
              <p className="fs-sol-desc">{sol.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JOIFood() {
  return (
    <section className="fs-joi-section">
      <div className="container">
        <div className="fs-joi-inner" data-animate="">
          <div className="fs-joi-left">
            <span className="fs-joi-badge">Featured</span>
            <h2 className="fs-joi-title">
              JOI Food
            </h2>
            <p className="fs-joi-sub">Smart Dining for Modern Workplaces</p>
            <p className="fs-joi-body">
              JOI Food brings together technology and hospitality to deliver a seamless dining
              experience. With <strong>Pre-Meal Ordering, Quick Service Restaurants (QSR),
              café concepts, grab-and-go counters, and digital food ordering</strong>, it offers
              greater convenience, faster service, and more choice.
            </p>
            <p className="fs-joi-body">
              Designed for today's dynamic workplaces, JOI Food transforms traditional
              cafeterias into vibrant dining destinations where speed, quality, and customer
              experience come together effortlessly.
            </p>
            <div className="fs-joi-tags">
              {['Pre-Meal Ordering', 'QSR Concepts', 'Café & Grab-and-Go', 'Digital Food Ordering'].map(tag => (
                <span key={tag} className="fs-joi-tag">
                  <CheckCircle size={13} strokeWidth={2.5} />
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="fs-joi-right">
            <div className="fs-joi-visual">
              <span className="fs-joi-logo-text">JOI<br /><em>Food</em></span>
              <p className="fs-joi-visual-sub">Smart Dining Technology</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CulinaryAndInnovation() {
  return (
    <section className="fs-ci-section">
      <div className="container">
        <div className="fs-ci-grid">
          {/* Culinary Excellence */}
          <div className="fs-ci-card" data-animate="">
            <div className="fs-ci-icon-wrap fs-ci-icon--gold">
              <ChefHat size={28} strokeWidth={1.6} />
            </div>
            <p className="section-eyebrow">Culinary Excellence</p>
            <h3 className="fs-ci-title">Every Meal Begins with Passion</h3>
            <p className="fs-ci-body">
              Exceptional dining starts with exceptional culinary talent. Our chefs and nutrition
              experts combine regional flavours, global inspirations, and evolving food trends
              to create menus that are balanced, innovative, and memorable.
            </p>
            <p className="fs-ci-body">
              Every recipe reflects a commitment to quality, consistency, nutrition, and
              hospitality, ensuring every meal is prepared with care and purpose.
            </p>
          </div>

          {/* Innovation */}
          <div className="fs-ci-card" data-animate="" style={{ transitionDelay: '0.15s' }}>
            <div className="fs-ci-icon-wrap fs-ci-icon--green">
              <Lightbulb size={28} strokeWidth={1.6} />
            </div>
            <p className="section-eyebrow">Innovation</p>
            <h3 className="fs-ci-title">Shaping the Future of Food Services</h3>
            <p className="fs-ci-body">
              Innovation is at the heart of every food operation. From <strong>electric
              kitchens</strong> and modern <strong>QSR concepts</strong> to smart ordering
              platforms and technology-enabled food operations, Catalyst continuously explores
              new ways to improve efficiency, dining experiences, and operational performance.
            </p>
            <p className="fs-ci-body">
              Every innovation is designed to simplify service while delivering greater
              convenience, consistency, and quality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustriesServed() {
  return (
    <section className="fs-industries-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Sector Reach</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Industries We <span className="highlight">Serve</span>
        </h2>
        <p className="fs-ind-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          Our food solutions are tailored to the unique needs of diverse industries and
          institutional environments.
        </p>
        <div className="fs-ind-grid" data-animate="" style={{ transitionDelay: '0.2s' }}>
          {INDUSTRIES.map(ind => (
            <div key={ind} className="fs-ind-tag">
              <span className="fs-ind-dot" />
              {ind}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyCatalystFood() {
  return (
    <section className="fs-why-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">The Catalyst Difference</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Why <span className="highlight">Catalyst</span>
        </h2>
        <div className="fs-why-grid">
          {WHY_CATALYST.map((item, i) => (
            <div
              key={item.title}
              className="fs-why-card"
              data-animate=""
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
            >
              <CheckCircle size={22} className="fs-why-check" />
              <h3 className="fs-why-title">{item.title}</h3>
              <p className="fs-why-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FoodClosing() {
  return (
    <section className="fs-closing-section">
      <div className="container">
        <div className="fs-closing-inner" data-animate="">
          <h2 className="fs-closing-title">
            Let's Reimagine <span className="highlight">Everyday Dining</span>
          </h2>
          <p className="fs-closing-body">
            Whether it's a workplace cafeteria, an industrial canteen, a hospital, an educational
            campus, or a corporate event, Catalyst partners with organizations to deliver food
            experiences that bring together quality, innovation, hospitality, and operational
            excellence.
          </p>
          <div className="fs-closing-ctas">
            <a href="#solutions" className="btn-primary">Explore Food Solutions <ArrowRight size={16} /></a>
            <a href="/about" className="btn-outline">Connect with Our Food Experts</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function FoodServicesPage() {
  useScrollReveal();
  return (
    <>
      <FoodHero />
      <FoodIntro />
      <FoodSolutions />
      <JOIFood />
      <CulinaryAndInnovation />
      <IndustriesServed />
      <WhyCatalystFood />
      <FoodClosing />
      <Footer />
    </>
  );
}
