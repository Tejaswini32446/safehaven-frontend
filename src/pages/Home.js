import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>🛡️ SafeHaven Support</h1>
          <h2>Gender-Responsive Domestic Violence Support System</h2>
          <p>
            A safe platform providing legal rights information, counselling support, 
            and emergency help for people facing domestic violence. We are committed 
            to gender equality and addressing health risks associated with domestic abuse.
          </p>
          <div className="hero-buttons">
            <Link to="/login" className="btn-primary">Get Started</Link>
            <button onClick={() => scrollToSection('features')} className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-box">
            <span className="stat-number">24/7</span>
            <span className="stat-text">Emergency Support</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">1000+</span>
            <span className="stat-text">Survivors Supported</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">50+</span>
            <span className="stat-text">Legal Experts</span>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <h2>Our Services</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚖️</div>
            <h3>Legal Rights</h3>
            <p>Access comprehensive information on legal rights, protection orders, and legal procedures under the DV Act.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🩺</div>
            <h3>Counselling Support</h3>
            <p>Connect with trained counselors for emotional support, trauma healing, and mental health resources.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏥</div>
            <h3>Health Resources</h3>
            <p>Access medical assistance, health information, and resources for physical and mental well-being.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Support Services</h3>
            <p>Connect with shelter homes, financial aid programs, and community support networks.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚨</div>
            <h3>Emergency Help</h3>
            <p>Immediate access to emergency contacts, hotlines, and crisis intervention services.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Gender Equality</h3>
            <p>We promote gender equality and empower survivors with knowledge and resources.</p>
          </div>
        </div>
      </section>

      <section className="user-roles-section">
        <h2>Who We Serve</h2>
        <div className="roles-grid">
          <div className="role-card survivor">
            <div className="role-icon">👤</div>
            <h3>Victims & Survivors</h3>
            <ul>
              <li>Access resources and information</li>
              <li>Seek help and support</li>
              <li>Connect with services</li>
              <li>Learn about legal rights</li>
            </ul>
            <Link to="/login" className="role-btn">Access Portal</Link>
          </div>
          <div className="role-card counsellor">
            <div className="role-icon">🩺</div>
            <h3>Counsellors</h3>
            <ul>
              <li>Manage client sessions</li>
              <li>Track progress</li>
              <li>Provide guidance</li>
              <li>Access resources</li>
            </ul>
            <Link to="/login" className="role-btn">Counsellor Login</Link>
          </div>
          <div className="role-card legal">
            <div className="role-icon">⚖️</div>
            <h3>Legal Advisors</h3>
            <ul>
              <li>Legal consultation</li>
              <li>Case management</li>
              <li>Resource library</li>
              <li>Document templates</li>
            </ul>
            <Link to="/login" className="role-btn">Legal Login</Link>
          </div>
          <div className="role-card admin">
            <div className="role-icon">🔐</div>
            <h3>Administrators</h3>
            <ul>
              <li>User management</li>
              <li>Content control</li>
              <li>Security monitoring</li>
              <li>Analytics & reports</li>
            </ul>
            <Link to="/login" className="role-btn">Admin Login</Link>
          </div>
        </div>
      </section>

      <section className="emergency-section">
        <div className="emergency-content">
          <h2>🚨 Need Immediate Help?</h2>
          <p>If you are in immediate danger, please contact emergency services.</p>
          <div className="emergency-numbers">
            <div className="emergency-number">
              <span className="number">112</span>
              <span className="service">National Emergency</span>
            </div>
            <div className="emergency-number">
              <span className="number">1091</span>
              <span className="service">Women Helpline</span>
            </div>
            <div className="emergency-number">
              <span className="number">100</span>
              <span className="service">Police</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>About SafeHaven</h2>
        <div className="about-content">
          <p>
            SafeHaven is a gender-responsive web application designed to support survivors 
            of domestic violence. We provide a comprehensive platform that addresses the 
            physical, emotional, legal, and financial needs of survivors.
          </p>
          <p>
            Our mission is to empower survivors with knowledge, resources, and support 
            services while ensuring their safety and privacy. We work towards a society 
            free from domestic violence where everyone can live with dignity and respect.
          </p>
          <div className="mission-values">
            <div className="value">
              <h4>🛡️ Safety First</h4>
              <p>We prioritize the safety and security of all users.</p>
            </div>
            <div className="value">
              <h4>🤝 Confidential</h4>
              <p>Your privacy is protected at all times.</p>
            </div>
            <div className="value">
              <h4>💪 Empowering</h4>
              <p>We empower survivors with knowledge and resources.</p>
            </div>
            <div className="value">
              <h4>⚖️ Equal Rights</h4>
              <p>We promote gender equality and human rights.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
