export default function OurFoundations() {
  return (
    <section className="foundations-section">
      <div className="container">
        <div className="foundations-grid">

          {/* Text */}
          <div className="foundations-text">
            <p className="section-eyebrow" data-animate="">Our Foundations</p>
            <h2 className="foundations-title" data-animate="" style={{ transitionDelay: '0.1s' }}>
              People are at the heart of every great{' '}
              <span className="highlight">experience.</span>
            </h2>
            <p className="foundations-body" data-animate="" style={{ transitionDelay: '0.2s' }}>
              At Catalyst, our foundations define how we create value and deliver impact. This belief
              guides everything we do — driving our commitment to operational excellence, inspiring
              our approach to innovation, and shaping our responsibility towards people, communities,
              and the environment.
            </p>
            <p className="foundations-body" data-animate="" style={{ transitionDelay: '0.3s' }}>
              By combining expertise, technology, and sustainable practices, we create meaningful
              experiences and lasting value for every stakeholder we serve.
            </p>
          </div>

          {/* Image */}
          <div className="foundations-visual" data-animate="" style={{ transitionDelay: '0.25s' }}>
            <div className="foundations-img-wrap">
              <img src="/sus.png" alt="Catalyst sustainability foundations" className="foundations-img" />
              <div className="foundations-img-overlay"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
