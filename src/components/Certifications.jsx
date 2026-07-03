import { ShieldCheck } from 'lucide-react';

const CERTS = [
  {
    code: 'ISO 9001:2015',
    title: 'Quality Management Systems',
    color: '#005191',
    iconBg: 'rgba(0,81,145,0.11)',
  },
  {
    code: 'ISO 14001:2015',
    title: 'Environmental Management Systems',
    color: '#288821',
    iconBg: 'rgba(40,136,33,0.11)',
  },
  {
    code: 'ISO 45001:2018',
    title: 'Occupational Health & Safety Management Systems',
    color: '#e74c3c',
    iconBg: 'rgba(231,76,60,0.10)',
  },
  {
    code: 'FSSAI Certified',
    title: 'Food Safety & Regulatory Compliance Operations',
    color: '#f0b454',
    iconBg: 'rgba(240,180,84,0.14)',
  },
  {
    code: 'NABH-Aligned',
    title: 'Healthcare Support Practices — Quality Standards in Healthcare Environments',
    color: '#e74c3c',
    iconBg: 'rgba(231,76,60,0.10)',
  },
  {
    code: 'ESG & Sustainability',
    title: 'Responsible Operations & Long-term Environmental Stewardship',
    color: '#288821',
    iconBg: 'rgba(40,136,33,0.11)',
  },
  {
    code: 'Statutory Compliance',
    title: 'Industry-Specific Standards, Safety Protocols & Governance Requirements',
    color: '#005191',
    iconBg: 'rgba(0,81,145,0.11)',
  },
];

export default function Certifications() {
  return (
    <section className="certs-section">
      <div className="container">
        <p className="section-eyebrow center" data-animate="">Standards & Quality</p>
        <h2 className="section-title center" data-animate="" style={{ transitionDelay: '0.1s' }}>
          Certifications & <span className="highlight">Accreditations</span>
        </h2>
        <p className="certs-intro" data-animate="" style={{ transitionDelay: '0.15s' }}>
          Our commitment to quality, safety, and sustainability is backed by recognised international
          standards and industry accreditations.
        </p>

        <div className="certs-grid">
          {CERTS.map((cert, i) => (
            <div
              key={cert.code}
              className="cert-card"
              data-animate=""
              style={{ transitionDelay: `${(i % 4) * 0.1}s` }}
            >
              <div
                className="cert-icon-wrap"
                style={{ background: cert.iconBg, color: cert.color }}
              >
                <ShieldCheck size={22} />
              </div>
              <span className="cert-code" style={{ color: cert.color }}>{cert.code}</span>
              <p className="cert-title">{cert.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
