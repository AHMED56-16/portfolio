import "./Hero.css";
import profileImg from "../assests/profile.jpg";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <div className="eyebrow">Electrical Engineering · NED University · Karachi</div>
          <h1 className="hero-title">
            Muhammad Ahmed
            <br />
            Raza
          </h1>
          <p className="hero-role">Electrical Engineering Student</p>
          <p className="hero-desc">
            Bridging the space between circuits, firmware, and physical hardware.
            Passionate about embedded systems, robotics, and turning complex engineering
            concepts into functional, real-world solutions.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#projects">
              View projects
            </a>
            <a className="btn secondary" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-scope">
          <div className="scope-header">
            <span>STATUS</span>
            <span className="scope-dot" />
            <span>ONLINE</span>
          </div>

          <div className="profile-frame">
            <span className="corner corner-tl" />
            <span className="corner corner-tr" />
            <span className="corner corner-bl" />
            <span className="corner corner-br" />
            <img src={profileImg} alt="Muhammad Ahmed Raza" />
          </div>
          <div className="profile-caption">M. A. RAZA</div>

          <div className="scope-readout">
            <div>
              <span className="scope-label">CGPA</span>
              <span className="scope-value">3.688</span>
            </div>
            <div>
              <span className="scope-label">SEM</span>
              <span className="scope-value">03</span>
            </div>
            <div>
              <span className="scope-label">BRANCH</span>
              <span className="scope-value">EE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}