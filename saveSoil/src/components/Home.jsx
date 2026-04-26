import './Home.css';

const STRIP_ITEMS = [
  'Protect Our Soil', 'Report Medical Waste', 'Clean Land Initiative',
  'Safe Future', 'Environmental Action', 'Community Driven',
  'Protect Our Soil', 'Report Medical Waste', 'Clean Land Initiative',
  'Safe Future', 'Environmental Action', 'Community Driven',
];

export default function Home({ onGetStarted }) {
  return (
    <div className="home">

      {/* ── HEADER ── */}
      <header className="home-header">
        <h1>save<span className="accent">Soil</span></h1>
        <nav>
          <a href="#how">How It Works</a>
          <a href="#impact">Impact</a>
          <a href="#join">Join</a>
          <button className="btn btn-outline" onClick={onGetStarted}>Log In</button>
        </nav>
      </header>

      {/* ── HERO ── */}
      <section className="hero">
        {/* Left */}
        <div className="hero-left">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Environmental Protection Platform
          </div>

          <h2>
            Keeping <span className="hl-green">Our Soil</span><br />
            Safe From <span className="hl-red">Medical Waste</span>
          </h2>

          <p>
            Spot hazardous medical waste in public spaces and report it in seconds.
            Our certified teams collect, neutralise, and safely dispose of it —
            protecting soil, water, and future harvests.
          </p>

          <div className="hero-actions">
            <button className="btn btn-red" onClick={onGetStarted}>
              Report Waste →
            </button>
            <button className="btn btn-ghost" onClick={onGetStarted}>
              Learn More
            </button>
          </div>

          <div className="hero-trust">
            <span className="hero-trust-label">Trusted by</span>
            <div className="hero-trust-items">
              <span className="trust-pill">Clinics</span>
              <span className="trust-pill">NGOs</span>
              <span className="trust-pill">Municipalities</span>
              <span className="trust-pill">Citizens</span>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="hero-right">
          <div className="hero-bg-grid" />
          <div className="hero-circle-lg" />
          <div className="hero-circle-sm" />

          <div className="hero-stat-cards">
            <div className="hsc">
              <span className="hsc-icon">🌱</span>
              <div className="hsc-label">Soil Saved</div>
              <div className="hsc-val">12k+</div>
            </div>
            <div className="hsc red-card">
              <span className="hsc-icon">⚠️</span>
              <div className="hsc-label">Reports</div>
              <div className="hsc-val">1M+</div>
            </div>
            <div className="hsc">
              <span className="hsc-icon">♻️</span>
              <div className="hsc-label">Recycled</div>
              <div className="hsc-val">98%</div>
            </div>
          </div>

          <div className="hero-bottom-bar">
            <div className="bar-text">
              <strong>Active in 14 cities</strong> — real-time waste tracking
              and certified collection teams on standby.
            </div>
            <div className="hero-live">
              <span className="hero-live-dot" />
              Live
            </div>
          </div>
        </div>
      </section>

      {/* ── BANNER STRIP ── */}
      <div className="banner-strip" aria-hidden="true">
        <span className="strip-label">Urgent Action</span>
        <div className="strip-scroll">
          {STRIP_ITEMS.map((item, i) => (
            <span key={i} className="strip-item">{item}</span>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="section">
        <div className="how-head">
          <div>
            <p className="eyebrow">Process</p>
            <h3 className="sec-title">How It Works</h3>
            <p className="sec-sub">
              Three simple steps — from spotting waste to protecting the soil beneath your feet.
            </p>
          </div>
          <button className="btn" onClick={onGetStarted} style={{ flexShrink: 0 }}>
            Get Started →
          </button>
        </div>

        <div className="features">
          <div className="feature">
            <div className="feat-num">01</div>
            <h4>Spot It</h4>
            <p>
              Identify hazardous medical waste in public areas — needles, vials,
              or contaminated materials left in the open.
            </p>
          </div>
          <div className="feature">
            <div className="feat-num">02</div>
            <h4>Report It</h4>
            <p>
              Submit the exact location through our platform in seconds.
              Add a photo and brief note — that's all it takes.
            </p>
          </div>
          <div className="feature">
            <div className="feat-num">03</div>
            <h4>We Handle It</h4>
            <p>
              Our certified team safely collects, processes, and neutralises
              the waste — keeping soil and groundwater clean.
            </p>
          </div>
        </div>
      </section>

      {/* ── IMPACT STATS ── */}
      <section id="impact" className="stats-section">
        <div className="stats-layout">
          <div className="stats-left">
            <p className="eyebrow red">Our Impact</p>
            <h3 className="sec-title">Measurable Environmental Results</h3>
            <p className="sec-sub" style={{ marginTop: 12, marginBottom: 32 }}>
              Every report filed translates directly into cleaner land, safer water,
              and healthier communities. Here's what the data shows.
            </p>
            <button className="btn" onClick={onGetStarted}>View Full Report →</button>
          </div>

          <div className="stats-grid">
            <div className="stat-card dark">
              <div className="stat-num">35<span className="stat-pct">%</span></div>
              <div className="stat-label">Less soil contamination in monitored zones</div>
              <div className="stat-bar"><div className="stat-bar-fill" style={{ width: '35%' }} /></div>
            </div>
            <div className="stat-card">
              <div className="stat-num">25<span className="stat-pct">%</span></div>
              <div className="stat-label">Reduced groundwater pollution risk</div>
              <div className="stat-bar"><div className="stat-bar-fill" style={{ width: '25%' }} /></div>
            </div>
            <div className="stat-card">
              <div className="stat-num">20<span className="stat-pct">%</span></div>
              <div className="stat-label">Safer crops near collection zones</div>
              <div className="stat-bar"><div className="stat-bar-fill" style={{ width: '20%' }} /></div>
            </div>
            <div className="stat-card">
              <div className="stat-num">15<span className="stat-pct">%</span></div>
              <div className="stat-label">Improved soil fertility after treatment</div>
              <div className="stat-bar"><div className="stat-bar-fill" style={{ width: '15%' }} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── JOIN ── */}
      <section id="join" className="cta-section">
        <div className="cta-inner">
          <div className="cta-ring-1" />
          <div className="cta-ring-2" />
          <div>
            <p className="cta-eyebrow">Get Involved</p>
            <h3>Join the Movement for Cleaner Land</h3>
            <p>
              Clinics, citizens, and organisations work together on our platform
              to protect shared environment. Every action counts — together we
              safeguard the soil that feeds us all.
            </p>
          </div>
          <div className="cta-btns">
            <button className="btn-white" onClick={onGetStarted}>Get Started Free</button>
            <button className="btn-outline-white" onClick={onGetStarted}>Learn More</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="home-footer">
        <div className="footer-logo">save<span className="accent">Soil</span></div>
        <div className="footer-links">
          <a href="#how">How It Works</a>
          <a href="#impact">Impact</a>
          <a href="#join">Join</a>
          <a href="#">Privacy</a>
        </div>
        <p className="footer-copy">© 2026 saveSoil — Clean Land, Safe Future</p>
      </footer>

    </div>
  );
}