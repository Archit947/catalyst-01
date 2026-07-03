import React from 'react';
import { Building2, Factory, Landmark, GraduationCap, HeartPulse } from 'lucide-react';

const SECTORS = [
  {
    Icon: Building2,
    color: '#f0b454',
    iconBg: 'rgba(240,180,84,0.14)',
    title: 'Corporate & Commercial Spaces',
    tagline: 'Workplaces are more than buildings — they are where ideas grow, teams connect, and performance takes shape.',
    body: 'We help organizations create engaging, high-performing environments that elevate employee experiences and support business success.',
  },
  {
    Icon: Factory,
    color: '#005191',
    iconBg: 'rgba(0,81,145,0.12)',
    title: 'Manufacturing, Industrial & Infrastructure',
    tagline: 'Powering the environments that drive industry forward.',
    body: 'From manufacturing facilities to logistics networks and critical infrastructure, we create high-performing environments that strengthen operational continuity, workforce experience, and business resilience.',
  },
  {
    Icon: Landmark,
    color: '#288821',
    iconBg: 'rgba(40,136,33,0.12)',
    title: 'Infrastructure, Public Sector & Smart Cities',
    tagline: 'As cities and public spaces evolve, organizations require trusted partners to support large-scale infrastructure.',
    body: 'Our approach focuses on creating sustainable environments that support future-ready communities and enable sustainable growth.',
  },
  {
    Icon: GraduationCap,
    color: '#7c3aed',
    iconBg: 'rgba(124,58,237,0.11)',
    title: 'Education & Community Living',
    tagline: 'Educational campuses and residential communities are more than physical spaces — they are environments where people learn, grow, and connect.',
    body: 'Catalyst helps schools, universities, student residences, and residential communities create safe, welcoming, and sustainable environments that enrich everyday experiences.',
  },
  {
    Icon: HeartPulse,
    color: '#e74c3c',
    iconBg: 'rgba(231,76,60,0.11)',
    title: 'Healthcare Technology Management',
    tagline: 'Supporting better care through people, technology, and operational excellence.',
    body: 'We help hospitals, healthcare institutions, and life sciences organizations enhance patient experiences, optimize clinical operations, and maximize the performance of critical healthcare technologies while maintaining the highest standards of safety, compliance, and care quality.',
  },
];

export default function Sectors() {
  return (
    <section className="sectors-section" id="sectors">
      <div className="container">

        {/* Header */}
        <div className="sectors-header">
          <p className="section-eyebrow center">What We Serve</p>
          <h2 className="section-title center" data-animate="">
            Our <span className="highlight">Sectors</span>
          </h2>
          <p className="sectors-intro" data-animate="" style={{ transitionDelay: '0.12s' }}>
            Every environment presents unique challenges and opportunities. Catalyst combines
            industry expertise, integrated services, and technology-driven solutions to create
            healthier, safer, and more efficient environments that enhance experiences and deliver
            lasting value.
          </p>
        </div>

        {/* Cards */}
        <div className="sectors-grid">
          {SECTORS.map((sector, i) => (
            <div
              key={sector.title}
              className="sector-card"
              data-animate=""
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className="sector-icon-wrap"
                style={{ '--sector-color': sector.color, '--sector-icon-bg': sector.iconBg }}
              >
                <sector.Icon size={26} />
              </div>
              <h3 className="sector-title">{sector.title}</h3>
              <p className="sector-tagline" style={{ color: sector.color }}>{sector.tagline}</p>
              <p className="sector-body">{sector.body}</p>
            </div>
          ))}
        </div>

        {/* Closing statement */}
        <div className="sectors-closing" data-animate="">
          <p className="sectors-closing-text">
            Wherever people <strong>work, learn, heal, live, or connect</strong>, Catalyst creates
            environments that enable well-being, inspire performance, and deliver lasting value.
          </p>
        </div>

      </div>
    </section>
  );
}
