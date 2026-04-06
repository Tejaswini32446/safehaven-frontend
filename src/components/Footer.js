import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🛡️ Safe Haven</h3>
          <p>Supporting survivors, empowering lives</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/#about">About Us</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Emergency Contacts</h4>
          <ul>
            <li>🚨 Police: 100</li>
            <li>🚨 Ambulance: 102</li>
            <li>🚨 Emergency: 112</li>
            <li>🚨 Women Helpline: 1091</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li><a href="/#legal">Legal Rights</a></li>
            <li><a href="/#health">Health Resources</a></li>
            <li><a href="/#support">Support Services</a></li>
            <li><a href="/#safety">Safety Planning</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Safe Haven Support System. All rights reserved.</p>
        <p className="disclaimer">This is a demo application. In case of emergency, please contact your local authorities.</p>
      </div>
    </footer>
  );
}

export default Footer;
