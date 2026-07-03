const NUMBERS = [
  {
    num: 'XX+',
    label: 'Years',
    desc: 'Delivering integrated solutions across diverse industries.',
    icon: '📅',
  },
  {
    num: 'XX+',
    label: 'Locations',
    desc: 'Supporting organizations across India.',
    icon: '📍',
  },
  {
    num: 'XX,XXX+',
    label: 'Workforce',
    desc: 'Driving excellence through skilled and dedicated professionals.',
    icon: '👥',
  },
  {
    num: 'XX+',
    label: 'Client Partnerships',
    desc: 'Built on trust, performance, and long-term collaboration.',
    icon: '🤝',
  },
  {
    num: 'XX M+',
    label: 'Meals Served Annually',
    desc: 'Nourishing workplaces, communities, and institutions every day.',
    icon: '🍽️',
  },
  {
    num: 'XX M+',
    label: 'Sq. Ft. Managed',
    desc: 'Maintaining safe, efficient, and high-performing environments.',
    icon: '🏢',
  },
  {
    num: 'XX+',
    label: 'Healthcare Assets Managed',
    desc: 'Supporting reliable healthcare operations and patient care.',
    icon: '🏥',
  },
  {
    num: 'XX+',
    label: 'Infrastructure & Community Projects',
    desc: 'Contributing to sustainable growth and resilient ecosystems.',
    icon: '🏗️',
  },
];

export default function KeyNumbers() {
  return (
    <section className="keynumbers-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">By The Numbers</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Key <span className="highlight">Numbers</span>
        </h2>
        <p className="keynumbers-note" data-animate="" style={{ transitionDelay: '0.15s' }}>
          Numbers to be added
        </p>

        <div className="keynumbers-grid">
          {NUMBERS.map((item, i) => (
            <div
              key={item.label}
              className="keynumber-card"
              data-animate=""
              style={{ transitionDelay: `${(i % 4) * 0.1}s` }}
            >
              <span className="keynumber-icon">{item.icon}</span>
              <span className="keynumber-num">{item.num}</span>
              <span className="keynumber-label">{item.label}</span>
              <p className="keynumber-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
