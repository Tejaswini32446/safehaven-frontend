import React, { useState } from "react";
import { useAuth } from "../App";
import "./Survivor.css";

function Survivor() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [expandedLegal, setExpandedLegal] = useState(null);
  const [expandedService, setExpandedService] = useState(null);

  const toggleLegalExpand = (index) => {
    setExpandedLegal(expandedLegal === index ? null : index);
  };

  const toggleServiceExpand = (index) => {
    setExpandedService(expandedService === index ? null : index);
  };

  const resources = {
    emergency: [
      { name: "National Emergency Helpline", number: "112", available: "24/7" },
      { name: "Women Helpline", number: "1091", available: "24/7" },
      { name: "Police", number: "100", available: "24/7" },
      { name: "Ambulance", number: "102", available: "24/7" },
    ],
    supportServices: [
      { name: "Shelter Homes", type: "Emergency Shelter", contact: "Contact via 1091" },
      { name: "Counselling Services", type: "Emotional Support", contact: "Available 9AM-6PM" },
      { name: "Medical Assistance", type: "Healthcare", contact: "Local Hospital" },
      { name: "Financial Aid", type: "Economic Support", contact: "Social Welfare Office" },
    ],
    legalRights: [
      { title: "Domestic Violence Act", description: "Protection against domestic violence, residence rights, monetary relief" },
      { title: "Indian Penal Code Section 498A", description: "Punishment for husband or relative for cruelty" },
      { title: "Protection of Women from Domestic Violence Act 2005", description: "Comprehensive protection for women" },
      { title: "Right to File FIR", description: "Can file complaint at any police station" },
    ],
    healthResources: [
      { title: "Physical Health", items: ["Medical examination", "Injury treatment", "Pregnancy support"] },
      { title: "Mental Health", items: ["Counselling", "Trauma therapy", "Support groups"] },
      { title: "Reproductive Health", items: ["Emergency contraception", "HIV testing", "Support services"] },
    ],
    safetyPlan: [
      { step: 1, title: "Know Your Exit", description: "Identify safe places to go, keep emergency bag ready" },
      { step: 2, title: "Emergency Contacts", description: "Have trusted friends/family numbers memorized" },
      { step: 3, title: "Important Documents", description: "Keep copies of ID, bank documents in safe place" },
      { step: 4, title: "Financial Planning", description: "Have some money saved, know your financial options" },
      { step: 5, title: "Legal Preparation", description: "Know your rights, gather evidence of abuse" },
    ]
  };

  const [counsellingRequests, setCounsellingRequests] = useState([]);
  const [legalRequests, setLegalRequests] = useState([]);

  const requestCounselling = () => {
    const newRequest = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      status: "Pending",
      type: "Counselling"
    };
    setCounsellingRequests([...counsellingRequests, newRequest]);
    alert("Counselling request submitted! A counsellor will contact you soon.");
  };

  const requestLegalHelp = () => {
    const newRequest = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      status: "Pending",
      type: "Legal Aid"
    };
    setLegalRequests([...legalRequests, newRequest]);
    alert("Legal assistance request submitted! A legal advisor will contact you soon.");
  };

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "emergency", label: "Emergency Help", icon: "🚨" },
    { id: "resources", label: "Resources", icon: "📚" },
    { id: "legal", label: "Legal Rights", icon: "⚖️" },
    { id: "health", label: "Health", icon: "🏥" },
    { id: "services", label: "Services", icon: "🤝" },
  ];

  return (
    <div className="survivor-page">
      {emergencyMode && (
        <div className="emergency-overlay">
          <div className="emergency-content">
            <h2>🚨 EMERGENCY MODE ACTIVATED</h2>
            <p>Stay calm. We're here to help.</p>
            <div className="emergency-numbers">
              <a href="tel:112" className="emergency-call">📞 Call 112</a>
              <a href="tel:100" className="emergency-call">👮 Call Police</a>
              <a href="tel:102" className="emergency-call">🚑 Call Ambulance</a>
            </div>
            <button onClick={() => setEmergencyMode(false)} className="exit-emergency">
              Exit Emergency Mode
            </button>
          </div>
        </div>
      )}

      <div className="survivor-header">
        <div className="welcome-section">
          <h1>Welcome, {user?.name || "Survivor"}</h1>
          <p>You are not alone. We're here to support you.</p>
        </div>
        <button 
          className="emergency-btn"
          onClick={() => setEmergencyMode(true)}
        >
          🚨 Emergency Help
        </button>
      </div>

      <div className="survivor-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="survivor-content">
        {activeTab === "dashboard" && (
          <div className="dashboard-content">
            <div className="quick-actions">
              <h2>Quick Actions</h2>
              <div className="action-cards">
                <div className="action-card" onClick={requestCounselling}>
                  <span className="action-icon">🩺</span>
                  <h3>Request Counselling</h3>
                  <p>Get emotional support from trained professionals</p>
                </div>
                <div className="action-card" onClick={requestLegalHelp}>
                  <span className="action-icon">⚖️</span>
                  <h3>Legal Assistance</h3>
                  <p>Connect with legal advisors for guidance</p>
                </div>
                <div className="action-card" onClick={() => setActiveTab("resources")}>
                  <span className="action-icon">📚</span>
                  <h3>View Resources</h3>
                  <p>Access educational materials and guides</p>
                </div>
                <div className="action-card" onClick={() => setActiveTab("health")}>
                  <span className="action-icon">🏥</span>
                  <h3>Health Resources</h3>
                  <p>Medical and mental health support</p>
                </div>
              </div>
            </div>

            <div className="my-requests">
              <h2>My Requests</h2>
              {counsellingRequests.length === 0 && legalRequests.length === 0 ? (
                <p className="no-requests">No pending requests</p>
              ) : (
                <div className="requests-list">
                  {[...counsellingRequests, ...legalRequests].map(req => (
                    <div key={req.id} className="request-item">
                      <span className="request-type">{req.type}</span>
                      <span className="request-date">{req.date}</span>
                      <span className="request-status">{req.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="safety-tips">
              <h2>Safety Planning</h2>
              <div className="tips-grid">
                {resources.safetyPlan.map(tip => (
                  <div key={tip.step} className="tip-card">
                    <span className="tip-number">{tip.step}</span>
                    <h4>{tip.title}</h4>
                    <p>{tip.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "emergency" && (
          <div className="emergency-content">
            <h2>🚨 Emergency Contacts</h2>
            <p className="section-desc">These services are available 24/7 to help you</p>
            
            <div className="emergency-grid">
              {resources.emergency.map((item, index) => (
                <div key={index} className="emergency-card">
                  <h3>{item.name}</h3>
                  <a href={`tel:${item.number}`} className="emergency-number">
                    📞 {item.number}
                  </a>
                  <span className="availability">{item.available}</span>
                </div>
              ))}
            </div>

            <div className="immediate-actions">
              <h3>Immediate Actions</h3>
              <ul>
                <li>Find a safe place away from the abuser</li>
                <li>Call emergency services if in immediate danger</li>
                <li>Tell a trusted neighbour or friend</li>
                <li>Go to a police station or shelter</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === "resources" && (
          <div className="resources-content">
            <h2>📚 Educational Resources</h2>
            
            <div className="resource-category">
              <h3>Understanding Domestic Violence</h3>
              <ul>
                <li><strong>Physical Abuse:</strong> Hitting, slapping, kicking, pushing, choking</li>
                <li><strong>Emotional Abuse:</strong> Name-calling, humiliation, threats, isolation</li>
                <li><strong>Sexual Abuse:</strong> Forced sexual acts, reproductive coercion</li>
                <li><strong>Economic Abuse:</strong> Controlling finances, preventing employment</li>
              </ul>
            </div>

            <div className="resource-category">
              <h3>Warning Signs</h3>
              <ul>
                <li>Partner checks your phone or location constantly</li>
                <li>Partner threatens you or your family</li>
                <li>Partner prevents you from seeing friends/family</li>
                <li>Partner controls all money decisions</li>
                <li>You feel afraid to disagree with your partner</li>
              </ul>
            </div>

            <div className="resource-category">
              <h3>Support Services</h3>
              <div className="services-grid">
                {resources.supportServices.map((service, index) => (
                  <div key={index} className="service-card">
                    <h4>{service.name}</h4>
                    <span className="service-type">{service.type}</span>
                    <p>{service.contact}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "legal" && (
          <div className="legal-content">
            <h2>⚖️ Your Legal Rights</h2>
            <p className="section-desc">Know your rights under Indian law</p>

            <div className="legal-rights">
              {resources.legalRights.map((right, index) => (
                <div key={index} className="legal-card">
                  <h3>{right.title}</h3>
                  <p>{right.description}</p>
                  {expandedLegal === index && (
                    <div className="legal-details">
                      <p>• You can file a complaint at any police station</p>
                      <p>• Free legal aid is available through the Legal Services Authorities</p>
                      <p>• You can seek protection orders under this act</p>
                      <p>• Contact: 1800-XXX-XXXX for legal assistance</p>
                    </div>
                  )}
                  <button 
                    className="learn-more-btn"
                    onClick={() => toggleLegalExpand(index)}
                  >
                    {expandedLegal === index ? "Show Less" : "Learn More"}
                  </button>
                </div>
              ))}
            </div>

            <div className="legal-actions">
              <h3>How to Take Legal Action</h3>
              <ol>
                <li>File a complaint at your local police station</li>
                <li>Apply for Protection Order under DV Act</li>
                <li>Seek medical certificate for evidence</li>
                <li>Contact a lawyer for legal representation</li>
                <li>Apply for maintenance if needed</li>
              </ol>
              <button className="legal-request-btn" onClick={requestLegalHelp}>
                Request Legal Assistance
              </button>
            </div>
          </div>
        )}

        {activeTab === "health" && (
          <div className="health-content">
            <h2>🏥 Health Resources</h2>
            <p className="section-desc">Your health and wellbeing are important</p>

            {resources.healthResources.map((category, index) => (
              <div key={index} className="health-category">
                <h3>{category.title}</h3>
                <ul>
                  {category.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="health-info">
              <h3>Important Information</h3>
              <ul>
                <li>Medical help is available even if you don't have identification</li>
                <li>All medical records are confidential</li>
                <li>You can request a female doctor if preferred</li>
                <li>Mental health counselling is free and voluntary</li>
              </ul>
            </div>

            <button className="counselling-btn" onClick={requestCounselling}>
              Request Counselling Session
            </button>
          </div>
        )}

        {activeTab === "services" && (
          <div className="services-content">
            <h2>🤝 Support Services</h2>
            <p className="section-desc">Connect with support services</p>

            <div className="services-list">
              <div className="service-section">
                <h3>🩺 Counselling Services</h3>
                <p>Speak with trained professionals about your experiences and feelings.</p>
                <button onClick={requestCounselling} className="service-btn">
                  Request Session
                </button>
              </div>

              <div className="service-section">
                <h3>🏠 Shelter Services</h3>
                <p>Safe and confidential shelter for you and your children.</p>
                <a href="tel:1091" className="service-btn">
                  Call for Shelter
                </a>
              </div>

              <div className="service-section">
                <h3>⚖️ Legal Aid</h3>
                <p>Free legal advice and assistance for survivors.</p>
                <button onClick={requestLegalHelp} className="service-btn">
                  Request Legal Help
                </button>
              </div>

              <div className="service-section">
                <h3>💰 Financial Assistance</h3>
                <p>Information about financial aid and employment support.</p>
                <button 
                  className="service-btn"
                  onClick={() => toggleServiceExpand(0)}
                >
                  {expandedService === 0 ? "Show Less" : "Learn More"}
                </button>
                {expandedService === 0 && (
                  <div className="service-details">
                    <p>• Government schemes for women empowerment</p>
                    <p>• Skill development programs</p>
                    <p>• Micro-finance options</p>
                    <p>• Contact: Ministry of Women & Child Development</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Survivor;
