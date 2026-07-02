import { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar';

const TRANSITION_MS = 1800;
const DISPLAY_MS = 6000;

const themes = [
  {
    color: '#f0b454',
    rgb: '240, 180, 84',
    titleHtml: 'Taste the <span class="highlight">Difference,</span><br>Taste the <span class="highlight">Good Life</span>',
    desc: 'Discover healthy, fresh and organic meals cooked daily and delivered to your doorstep. Premium food delivery for the modern palate.',
    pattern: '/food_pattern.svg',
  },
  {
    color: '#288821',
    rgb: '40, 136, 33',
    titleHtml: 'Pioneering <span class="highlight">Green,</span><br>Driving <span class="highlight">Sustainability</span>',
    desc: 'Partnering for a sustainable future. Explore our eco-friendly solutions and renewable energy initiatives designed to protect our planet.',
    pattern: '/sus_pattern.svg',
  },
  {
    color: '#005191',
    rgb: '0, 81, 145',
    titleHtml: 'Excellence in <span class="highlight">Operations,</span><br>Mastering <span class="highlight">Facilities</span>',
    desc: 'Delivering top-tier facility management services. We ensure your spaces are clean, safe, and operating at peak efficiency.',
    pattern: '/fm_pattern.svg',
  },
];

const PLATE_IMAGES = [
  { src: '/greek_salad.png', alt: 'Fresh Greek Salad' },
  { src: '/Gemini_Generated_Image_fiig9gfiig9gfiig.png', alt: 'Sus' },
  { src: '/Gemini_Generated_Image_f8mt7nf8mt7nf8mt.png', alt: 'FM' },
];

export default function Hero({ cartPulseCount }) {
  const heroRef = useRef(null);
  const carouselRef = useRef(null);
  const plateEls = useRef([]);
  const titleRef = useRef(null);
  const descRef = useRef(null);

  // themeIndex state drives title/desc re-render via JSX
  const [themeIndex, setThemeIndex] = useState(0);

  const animRef = useRef({
    plateAngles: [180, 60, -60],
    currentIndex: 0,
    nextIndex: 0,
    transitioning: false,
    phaseStart: 0,
    paused: false,
    rafId: null,
  });

  useEffect(() => {
    const renderPositions = () => {
      const carousel = carouselRef.current;
      if (!carousel) return;
      const { plateAngles } = animRef.current;
      const W = carousel.offsetWidth;
      const H = carousel.offsetHeight;
      const isMobile = W < 500;
      const isTablet = W < 780;
      const cx = W * 0.95;
      const cy = H * 0.5;
      const radius = isMobile ? W * 0.6 : W * 0.45;
      const mainScale = (isMobile ? 380 : isTablet ? 580 : Math.min(W * 0.68, 900)) / 100;
      const offScale = mainScale * 0.6;

      plateEls.current.forEach((plate, i) => {
        if (!plate) return;
        const angle = plateAngles[i];
        const normalized = ((angle % 360) + 360) % 360;
        const isMain = Math.abs(normalized - 180) < 10;
        const scale = isMain ? mainScale : offScale;
        plate.style.transform = `translate(${cx}px, ${cy}px) rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg) scale(${scale})`;
        plate.classList.toggle('is-main', isMain);
        plate.classList.toggle('is-mid', !isMain);
        plate.classList.toggle('is-small', !isMain);
      });
    };

    const applyTheme = (index) => {
      const theme = themes[index];
      if (!theme) return;
      const hero = heroRef.current;
      if (hero) {
        hero.style.setProperty('--hero-color', theme.color);
        hero.style.setProperty('--hero-rgb', theme.rgb);
        hero.style.setProperty('--hero-pattern', `url('${theme.pattern}')`);
        hero.style.setProperty('--hero-transition-duration', `${TRANSITION_MS}ms`);
      }
      setThemeIndex(index);
    };

    const beginTransition = () => {
      const state = animRef.current;
      state.transitioning = true;
      state.phaseStart = performance.now();
      state.nextIndex = (state.currentIndex + 1) % PLATE_IMAGES.length;
      state.plateAngles = state.plateAngles.map(a => a + 120);
      applyTheme(state.nextIndex);
      renderPositions();
    };

    const completeTransition = () => {
      const state = animRef.current;
      state.transitioning = false;
      state.currentIndex = state.nextIndex;
      state.phaseStart = performance.now();
    };

    const tick = (now) => {
      const state = animRef.current;
      if (!state.paused) {
        const elapsed = now - state.phaseStart;
        if (!state.transitioning && elapsed >= DISPLAY_MS) {
          beginTransition();
        } else if (state.transitioning && elapsed >= TRANSITION_MS) {
          completeTransition();
        }
      }
      state.rafId = requestAnimationFrame(tick);
    };

    const handleVisibilityChange = () => {
      animRef.current.paused = document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderPositions, 200);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    requestAnimationFrame(() => {
      applyTheme(animRef.current.currentIndex);
      renderPositions();
      animRef.current.phaseStart = performance.now() + 1600;
      animRef.current.rafId = requestAnimationFrame(tick);
    });

    return () => {
      if (animRef.current.rafId) cancelAnimationFrame(animRef.current.rafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  const currentTheme = themes[themeIndex];

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-blob"></div>

      <Navbar cartPulseCount={cartPulseCount} />

      <div className="hero-body">
        <div className="hero-text">
          <h1
            className="hero-title"
            ref={titleRef}
            dangerouslySetInnerHTML={{ __html: currentTheme.titleHtml }}
          />
          <p className="hero-desc" ref={descRef}>{currentTheme.desc}</p>
          <div style={{ marginTop: 32 }}>
            <a href="#menu" className="btn-primary">Explore</a>
          </div>
        </div>

        <div className="hero-plates" id="plate-carousel" ref={carouselRef}>
          {PLATE_IMAGES.map((plate, i) => (
            <div
              key={i}
              ref={el => { plateEls.current[i] = el; }}
              className="plate no-radius"
              data-slot-idx={i}
            >
              <img src={plate.src} alt={plate.alt} />
            </div>
          ))}
        </div>
      </div>

      <div className="hero-fade"></div>
    </section>
  );
}
