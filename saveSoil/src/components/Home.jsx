import './Home.css';

export default function Home({ onGetStarted }) {
  return (
    <div className="home">
      <header className="home-header">
        <h1>save<span className="accent">Soil</span></h1>
        <nav>
          <a href="#how">How It Works</a>
          <a href="#impact">Impact</a>
          <a href="#join">Join</a>
          <button className="btn btn-outline" onClick={onGetStarted}>
            Log In
          </button>
        </nav>
      </header>

      <section className="hero">
        <h2>Protecting Soil &amp; Environment from Medical Waste</h2>
        <p>
          Report hazardous medical waste in public places. We collect, recycle, and
          safely destroy it to protect our land and future.
        </p>
        <button className="btn" onClick={onGetStarted}>
          Report Waste
        </button>
      </section>

      <section id="how" className="section">
        <h3>How It Works</h3>
        <div className="features">
          <div className="feature">
            <h4>1. Spot It</h4>
            <p>Identify medical waste in public areas.</p>
          </div>
          <div className="feature">
            <h4>2. Report It</h4>
            <p>Send the location through our platform in seconds.</p>
          </div>
          <div className="feature">
            <h4>3. We Handle It</h4>
            <p>Our team safely collects and processes the waste.</p>
          </div>
        </div>
      </section>

      <section id="impact" className="section stats">
        <h3>Our Environmental Impact</h3>
        <div className="stats-grid">
          <div className="stat">
            <h4>35%</h4>
            <p>Less soil contamination</p>
          </div>
          <div className="stat">
            <h4>25%</h4>
            <p>Reduced water pollution risk</p>
          </div>
          <div className="stat">
            <h4>20%</h4>
            <p>Safer crops</p>
          </div>
          <div className="stat">
            <h4>15%</h4>
            <p>Improved soil fertility</p>
          </div>
        </div>
      </section>

      <section id="join" className="section">
        <h3>Join the Movement</h3>
        <p>
          Clinics, citizens, and organizations can work together to protect our
          environment.
        </p>
        <button className="btn" onClick={onGetStarted}>
          Get Started
        </button>
      </section>

      <footer className="home-footer">
        <p>© 2026 saveSoil | Clean Land, Safe Future</p>
      </footer>
    </div>
  );
}
