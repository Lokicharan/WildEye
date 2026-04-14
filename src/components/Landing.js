import React, { useState, useEffect } from 'react';
import Detect from './Detect';
import react from './logoicons/react.png';
import tf from './logoicons/tf.png';
import keras from './logoicons/keras.png';
import colab from './logoicons/colab.png';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --forest:   #0a1a0f;
    --moss:     #1c3a22;
    --leaf:     #2d6a35;
    --lime:     #6fcf47;
    --cream:    #f0ede6;
    --sand:     #c9c2b0;
    --danger:   #e05c3a;
    --white:    #ffffff;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: var(--forest);
    color: var(--cream);
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
  }

  /* ── NAVBAR ── */
  .ad-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 48px;
    background: rgba(10,26,15,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(111,207,71,0.15);
  }
  .ad-nav-brand {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.3rem;
    color: var(--lime); letter-spacing: -0.5px; text-decoration: none;
  }
  .ad-nav-brand img { width: 36px; height: 36px; border-radius: 8px; }
  .ad-nav-links { display: flex; align-items: center; gap: 32px; list-style: none; }
  .ad-nav-links a {
    color: var(--sand); text-decoration: none; font-size: 0.9rem; font-weight: 500;
    letter-spacing: 0.5px; transition: color 0.2s;
  }
  .ad-nav-links a:hover { color: var(--lime); }
  .ad-btn-try {
    background: var(--lime) !important; color: var(--forest) !important;
    padding: 9px 22px !important; border-radius: 6px; font-weight: 700 !important;
    transition: transform 0.2s, box-shadow 0.2s !important;
  }
  .ad-btn-try:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(111,207,71,0.35); }

  /* ── SECTION 1: HOME ── */
  #home {
    min-height: 100vh;
    display: flex; flex-direction: column; justify-content: center;
    padding: 120px 48px 80px;
    position: relative; overflow: hidden;
  }
  .home-bg-grid {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(111,207,71,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(111,207,71,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .home-bg-glow {
    position: absolute; top: -100px; right: -100px;
    width: 600px; height: 600px; border-radius: 50%;
    background: radial-gradient(circle, rgba(111,207,71,0.12) 0%, transparent 70%);
    pointer-events: none;
  }
  .home-inner {
    max-width: 1200px; margin: 0 auto; width: 100%;
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
    position: relative; z-index: 1;
  }
  .home-tag {
    display: inline-block; background: rgba(111,207,71,0.12);
    border: 1px solid rgba(111,207,71,0.3); color: var(--lime);
    font-size: 0.75rem; font-weight: 600; letter-spacing: 2px; text-transform: uppercase;
    padding: 6px 14px; border-radius: 100px; margin-bottom: 24px;
  }
  .home-title {
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: clamp(2.8rem, 5vw, 4.5rem); line-height: 1.05;
    color: var(--white); margin-bottom: 24px; letter-spacing: -1.5px;
  }
  .home-title span { color: var(--lime); }
  .home-desc {
    color: var(--sand); font-size: 1.05rem; line-height: 1.75;
    max-width: 480px; margin-bottom: 40px;
  }
  .home-actions { display: flex; gap: 16px; flex-wrap: wrap; }
  .btn-primary-ad {
    background: var(--lime); color: var(--forest);
    padding: 14px 32px; border-radius: 8px; font-weight: 700;
    font-family: 'Syne', sans-serif; font-size: 0.95rem;
    text-decoration: none; transition: transform 0.2s, box-shadow 0.2s;
    display: inline-block;
  }
  .btn-primary-ad:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(111,207,71,0.4); }
  .btn-ghost-ad {
    border: 1.5px solid rgba(111,207,71,0.4); color: var(--cream);
    padding: 14px 32px; border-radius: 8px; font-weight: 500;
    font-size: 0.95rem; text-decoration: none; transition: border-color 0.2s, color 0.2s;
    display: inline-block;
  }
  .btn-ghost-ad:hover { border-color: var(--lime); color: var(--lime); }

  .home-right { display: flex; flex-direction: column; gap: 16px; }
  .info-card {
    background: rgba(28,58,34,0.6); border: 1px solid rgba(111,207,71,0.15);
    border-radius: 12px; padding: 24px 28px; backdrop-filter: blur(8px);
    transition: border-color 0.3s, transform 0.3s, opacity 0.4s;
  }
  .info-card.active { border-color: rgba(111,207,71,0.5); transform: translateX(8px); opacity: 1 !important; }
  .info-card h3 {
    font-family: 'Syne', sans-serif; font-size: 1.05rem; font-weight: 700;
    color: var(--lime); margin-bottom: 8px;
  }
  .info-card p { color: var(--sand); font-size: 0.88rem; line-height: 1.65; }

  /* ── SECTION 2: FEATURES ── */
  #features {
    padding: 100px 48px;
    background: var(--moss);
    position: relative;
  }
  #features::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--lime), transparent);
  }
  .section-header { text-align: center; margin-bottom: 64px; }
  .section-label {
    font-size: 0.72rem; font-weight: 700; letter-spacing: 3px;
    text-transform: uppercase; color: var(--lime); margin-bottom: 12px;
  }
  .section-heading {
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: clamp(2rem, 3.5vw, 3rem); color: var(--white);
    letter-spacing: -1px;
  }
  .features-grid {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
  }
  .feature-card {
    background: rgba(10,26,15,0.7); border: 1px solid rgba(111,207,71,0.12);
    border-radius: 16px; padding: 32px 28px;
    transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
    position: relative; overflow: hidden;
  }
  .feature-card::after {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 2px;
    background: var(--lime); transform: scaleX(0); transition: transform 0.3s;
    transform-origin: left;
  }
  .feature-card:hover { border-color: rgba(111,207,71,0.35); transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
  .feature-card:hover::after { transform: scaleX(1); }
  .feature-icon {
    width: 52px; height: 52px; border-radius: 12px;
    background: rgba(111,207,71,0.1); border: 1px solid rgba(111,207,71,0.2);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px;
  }
  .feature-icon img { width: 28px; height: 28px; object-fit: contain; }
  .feature-card h3 {
    font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem;
    color: var(--white); margin-bottom: 10px;
  }
  .feature-card p { color: var(--sand); font-size: 0.875rem; line-height: 1.65; }

  /* ── SECTION 3: DEMO ── */
  #demo {
    padding: 100px 48px;
    background: var(--forest);
    position: relative;
  }
  #demo::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(111,207,71,0.5), transparent);
  }
  .demo-inner { max-width: 1000px; margin: 0 auto; }
  .demo-note {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(224,92,58,0.1); border: 1px solid rgba(224,92,58,0.3);
    color: var(--danger); font-size: 0.8rem; font-weight: 500;
    padding: 8px 16px; border-radius: 100px; margin-top: 32px;
  }

  /* ── FOOTER ── */
  .ad-footer {
    background: var(--moss); border-top: 1px solid rgba(111,207,71,0.1);
    padding: 48px; text-align: center;
  }
  .footer-tech {
    display: flex; align-items: center; justify-content: center;
    gap: 40px; flex-wrap: wrap; margin-bottom: 32px;
  }
  .footer-tech-item {
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    opacity: 0.6; transition: opacity 0.2s;
  }
  .footer-tech-item:hover { opacity: 1; }
  .footer-tech-item img { width: 48px; height: 48px; object-fit: contain; }
  .footer-tech-item span { font-size: 0.75rem; color: var(--sand); font-weight: 500; }
  .footer-copy { color: var(--sand); font-size: 0.82rem; opacity: 0.5; }
  .footer-links { display: flex; justify-content: center; gap: 28px; margin-bottom: 24px; list-style: none; }
  .footer-links a { color: var(--sand); text-decoration: none; font-size: 0.85rem; opacity: 0.7; transition: opacity 0.2s, color 0.2s; }
  .footer-links a:hover { opacity: 1; color: var(--lime); }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    .home-inner { grid-template-columns: 1fr; gap: 48px; }
    .home-right { display: none; }
    .features-grid { grid-template-columns: 1fr 1fr; }
    .ad-nav { padding: 16px 24px; }
    #home, #features, #demo { padding-left: 24px; padding-right: 24px; }
  }
  @media (max-width: 600px) {
    .features-grid { grid-template-columns: 1fr; }
    .ad-nav-links { display: none; }
  }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.7s ease both; }
  .delay-1 { animation-delay: 0.1s; }
  .delay-2 { animation-delay: 0.2s; }
  .delay-3 { animation-delay: 0.35s; }
  .delay-4 { animation-delay: 0.5s; }
`;

const features = [
  { icon: '/icons/ease-of-use.png',          title: 'Ease Of Use',               desc: 'Simple, elegant and mobile-compatible interface built for researchers and field workers alike.' },
  { icon: '/icons/saves-manual-labour.png',  title: 'Saves Manual Labour',       desc: 'Dramatically reduces time spent by biology researchers and volunteers labeling wildlife images.' },
  { icon: '/icons/accuracy.png',             title: '96% Accuracy',              desc: 'Identifies and localizes animals with bounding boxes at 96% accuracy across 11 species.' },
  { icon: '/icons/animal-spotting.png',      title: 'Auto Animal Spotting',      desc: 'Fully automatic real-time species detection — no manual triggers required.' },
  { icon: '/icons/species-identification.png', title: 'Species Identification',  desc: 'Detects 11 species: Butterfly, Elephant, Tiger, Lion, Horse, Panda, Bear, Monkey, Dog, Deer & Human.' },
  { icon: '/icons/offence-registration.png', title: 'Offence Registration',      desc: 'Register wildlife offences by uploading an image, geo-location, or both.' },
];

const cards = [
  { title: 'What is YOLO?',  text: 'You Only Look Once — predicts every object in an image with a single forward pass, reframing detection as a regression problem.' },
  { title: 'YOLOv8 Model',   text: 'Latest YOLO iteration with spatial attention, feature fusion & context aggregation for faster, more accurate detection.' },
  { title: 'YOLOv8 Nano',    text: 'Compact variant with fewer parameters — deployable on mobile phones, laptops, and low-spec hardware without sacrificing utility.' },
];

const Landing = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % cards.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <style>{styles}</style>

      {/* NAVBAR */}
      <nav className="ad-nav">
        <a href="#home" className="ad-nav-brand">
          <img src={`${process.env.PUBLIC_URL}/imgs/Logo.png`} alt="AnimDetection" />
          AnimDetection
        </a>
        <ul className="ad-nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#demo">Demo</a></li>
          <li><a href="#demo" className="ad-btn-try">Try Now</a></li>
        </ul>
      </nav>

      {/* ═══ SECTION 1 — HOME ═══ */}
      <section id="home">
        <div className="home-bg-grid" />
        <div className="home-bg-glow" />
        <div className="home-inner">

          <div>
            <div className="home-tag fade-up">Wildlife AI Detection</div>
            <h1 className="home-title fade-up delay-1">
              Detect Animals.<br />
              <span>Protect Wildlife.</span>
            </h1>
            <p className="home-desc fade-up delay-2">
              AnimDetection uses YOLOv8n to automatically identify and localize 11 wildlife species in images — safeguarding ecosystems through intelligent, real-time computer vision.
            </p>
            <div className="home-actions fade-up delay-3">
              <a href="#demo" className="btn-primary-ad">Try It Now</a>
              <a href="#features" className="btn-ghost-ad">See Features</a>
            </div>
          </div>

          <div className="home-right fade-up delay-4">
            {cards.map((c, i) => (
              <div key={i} className={`info-card${active === i ? ' active' : ''}`} style={{ opacity: active === i ? 1 : 0.45 }}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ═══ SECTION 2 — FEATURES ═══ */}
      <section id="features">
        <div className="section-header">
          <div className="section-label">What it does</div>
          <h2 className="section-heading">Powerful Features</h2>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">
                <img src={`${process.env.PUBLIC_URL}${f.icon}`} alt={f.title} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ SECTION 3 — DEMO ═══ */}
      <section id="demo">
        <div className="section-header">
          <div className="section-label">Live detection</div>
          <h2 className="section-heading">Try AnimDetection</h2>
        </div>
        <div className="demo-inner">
          <Detect />
          
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ad-footer">
        <div className="footer-tech">
          {[{ src: react, label: 'React' }, { src: tf, label: 'TensorFlow' }, { src: keras, label: 'Keras' }, { src: colab, label: 'Colab' }].map((t, i) => (
            <div className="footer-tech-item" key={i}>
              <img src={t.src} alt={t.label} />
              <span>{t.label}</span>
            </div>
          ))}
        </div>
        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#demo">Demo</a></li>
          
        </ul>
        <p className="footer-copy">AnimDetection · SEM 6 Project · Built with passion for wildlife conservation</p>
      </footer>
    </>
  );
};

export default Landing;