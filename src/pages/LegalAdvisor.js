import React, { useState } from "react";
import { useAuth } from "../App";
import "./LegalAdvisor.css";

function LegalAdvisor() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  const [cases, setCases] = useState([
    { id: 1, clientName: "Survivor A", caseType: "DV Case", status: "Active", filedDate: "2024-01-15", court: "Family Court" },
    { id: 2, clientName: "Survivor B", caseType: "Protection Order", status: "Pending", filedDate: "2024-01-18", court: "Magistrate Court" },
    { id: 3, clientName: "Survivor C", caseType: "Maintenance", status: "Active", filedDate: "2024-01-10", court: "Family Court" },
    { id: 4, clientName: "Survivor D", caseType: "Divorce", status: "Follow-up", filedDate: "2024-01-05", court: "High Court" },
  ]);

  const [legalRequests, setLegalRequests] = useState([
    { id: 1, clientName: "Client A", requestType: "Legal Consultation", date: "2024-01-20", status: "Pending" },
    { id: 2, clientName: "Client B", requestType: "Document Review", date: "2024-01-19", status: "Pending" },
  ]);

  const [resources, setResources] = useState([
    { 
      id: 1, 
      title: "Protection of Women from Domestic Violence Act 2005", 
      category: "Central Act",
      description: "Comprehensive legislation protecting women from domestic violence",
      lastUpdated: "2024-01-01"
    },
    { 
      id: 2, 
      title: "Indian Penal Code Section 498A", 
      category: "Criminal Law",
      description: "Cruelty by husband or relative - punishments and procedures",
      lastUpdated: "2024-01-01"
    },
    { 
      id: 3, 
      title: "Code of Criminal Procedure Section 125", 
      category: "Criminal Procedure",
      description: "Maintenance of wives, children and parents",
      lastUpdated: "2024-01-01"
    },
    { 
      id: 4, 
      title: "Guidelines for Protection Officers", 
      category: "Guidelines",
      description: "Duties and responsibilities of Protection Officers",
      lastUpdated: "2024-01-01"
    },
  ]);

  const [newResource, setNewResource] = useState({ title: "", category: "", description: "" });
  const [showAddForm, setShowAddForm] = useState(false);

  const acceptRequest = (id) => {
    setLegalRequests(legalRequests.map(req => 
      req.id === id ? { ...req, status: "Accepted" } : req
    ));
  };

  const addResource = () => {
    if (newResource.title && newResource.category && newResource.description) {
      setResources([...resources, {
        id: Date.now(),
        ...newResource,
        lastUpdated: new Date().toLocaleDateString()
      }]);
      setNewResource({ title: "", category: "", description: "" });
      setShowAddForm(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case "active": return "#28a745";
      case "pending": return "#ffc107";
      case "follow-up": return "#17a2b8";
      default: return "#6c757d";
    }
  };

  const stats = {
    totalCases: cases.length,
    activeCases: cases.filter(c => c.status === "Active").length,
    pendingRequests: legalRequests.filter(r => r.status === "Pending").length,
    courtDates: 3
  };

  const addNewCase = () => {
    const newCase = {
      id: Date.now(),
      clientName: "New Client",
      caseType: "New Case",
      status: "Active",
      filedDate: new Date().toLocaleDateString(),
      court: "TBD"
    };
    setCases([...cases, newCase]);
    alert("New case added successfully!");
  };

  return (
    <div className="legal-page">
      <div className="legal-header">
        <div className="welcome-section">
          <h1>⚖️ Legal Advisor Portal</h1>
          <p>Welcome, {user?.name || "Legal Advisor"}</p>
        </div>
        <div className="header-actions">
          <button className="action-btn-primary" onClick={addNewCase}>
            📝 New Case
          </button>
        </div>
      </div>

      <div className="legal-tabs">
        <button 
          className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          📊 Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === "cases" ? "active" : ""}`}
          onClick={() => setActiveTab("cases")}
        >
          📁 My Cases
        </button>
        <button 
          className={`tab-btn ${activeTab === "requests" ? "active" : ""}`}
          onClick={() => setActiveTab("requests")}
        >
          📨 Requests
        </button>
        <button 
          className={`tab-btn ${activeTab === "resources" ? "active" : ""}`}
          onClick={() => setActiveTab("resources")}
        >
          📚 Legal Resources
        </button>
        <button 
          className={`tab-btn ${activeTab === "documents" ? "active" : ""}`}
          onClick={() => setActiveTab("documents")}
        >
          📄 Documents
        </button>
      </div>

      <div className="legal-content">
        {activeTab === "dashboard" && (
          <div className="dashboard-content">
            <div className="stats-row">
              <div className="stat-card">
                <span className="stat-icon">📂</span>
                <div className="stat-info">
                  <span className="stat-number">{stats.totalCases}</span>
                  <span className="stat-label">Total Cases</span>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">⚡</span>
                <div className="stat-info">
                  <span className="stat-number">{stats.activeCases}</span>
                  <span className="stat-label">Active Cases</span>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📬</span>
                <div className="stat-info">
                  <span className="stat-number">{stats.pendingRequests}</span>
                  <span className="stat-label">Pending Requests</span>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">🏛️</span>
                <div className="stat-info">
                  <span className="stat-number">{stats.courtDates}</span>
                  <span className="stat-label">Court Dates</span>
                </div>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="dash-card">
                <h3>📅 Upcoming Court Dates</h3>
                <div className="court-list">
                  <div className="court-item">
                    <span className="date">Jan 22</span>
                    <span className="case">Survivor A vs Respondent</span>
                    <span className="court">Family Court</span>
                  </div>
                  <div className="court-item">
                    <span className="date">Jan 23</span>
                    <span className="case">Protection Order Hearing</span>
                    <span className="court">Magistrate Court</span>
                  </div>
                  <div className="court-item">
                    <span className="date">Jan 25</span>
                    <span className="case">Maintenance Hearing</span>
                    <span className="court">Family Court</span>
                  </div>
                </div>
              </div>

              <div className="dash-card">
                <h3>⚠️ Pending Requests</h3>
                <div className="pending-list">
                  {legalRequests.filter(r => r.status === "Pending").map(req => (
                    <div key={req.id} className="pending-item">
                      <div className="pending-info">
                        <span className="client">{req.clientName}</span>
                        <span className="type">{req.requestType}</span>
                      </div>
                      <button onClick={() => acceptRequest(req.id)} className="respond-btn">
                        Respond
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="dash-card full-width">
                <h3>📊 Case Status Overview</h3>
                <div className="case-status-grid">
                  <div className="status-item">
                    <div className="status-bar">
                      <div style={{ width: "40%", background: "#28a745" }}></div>
                    </div>
                    <span className="status-label">Active: 40%</span>
                  </div>
                  <div className="status-item">
                    <div className="status-bar">
                      <div style={{ width: "25%", background: "#ffc107" }}></div>
                    </div>
                    <span className="status-label">Pending: 25%</span>
                  </div>
                  <div className="status-item">
                    <div className="status-bar">
                      <div style={{ width: "20%", background: "#17a2b8" }}></div>
                    </div>
                    <span className="status-label">Follow-up: 20%</span>
                  </div>
                  <div className="status-item">
                    <div className="status-bar">
                      <div style={{ width: "15%", background: "#6c757d" }}></div>
                    </div>
                    <span className="status-label">Closed: 15%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "cases" && (
          <div className="cases-content">
            <div className="content-header">
              <h2>My Cases</h2>
              <button className="add-case-btn">+ New Case</button>
            </div>

            <div className="cases-grid">
              {cases.map(caseItem => (
                <div key={caseItem.id} className="case-card">
                  <div className="case-header">
                    <h3>{caseItem.clientName}</h3>
                    <span 
                      className="case-status"
                      style={{ backgroundColor: getStatusColor(caseItem.status) }}
                    >
                      {caseItem.status}
                    </span>
                  </div>
                  <div className="case-details">
                    <p><strong>Case Type:</strong> {caseItem.caseType}</p>
                    <p><strong>Filed Date:</strong> {caseItem.filedDate}</p>
                    <p><strong>Court:</strong> {caseItem.court}</p>
                  </div>
                  <div className="case-actions">
                    <button className="case-btn view">View Details</button>
                    <button className="case-btn update">Update Status</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "requests" && (
          <div className="requests-content">
            <h2>Legal Assistance Requests</h2>
            
            <div className="requests-list">
              {legalRequests.map(req => (
                <div key={req.id} className="request-card">
                  <div className="request-info">
                    <h3>{req.clientName}</h3>
                    <p className="request-type">{req.requestType}</p>
                    <p className="request-date">Requested on: {req.date}</p>
                  </div>
                  <div className="request-status">
                    <span className={`status-badge ${req.status.toLowerCase()}`}>
                      {req.status}
                    </span>
                  </div>
                  {req.status === "Pending" && (
                    <div className="request-actions">
                      <button onClick={() => acceptRequest(req.id)} className="accept-btn">
                        Accept
                      </button>
                      <button className="decline-btn">
                        Decline
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "resources" && (
          <div className="resources-content">
            <div className="content-header">
              <h2>Legal Resources</h2>
              <button 
                className="add-resource-btn"
                onClick={() => setShowAddForm(!showAddForm)}
              >
                + Add Resource
              </button>
            </div>

            {showAddForm && (
              <div className="add-resource-form">
                <h3>Add New Resource</h3>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Resource Title"
                    value={newResource.title}
                    onChange={(e) => setNewResource({...newResource, title: e.target.value})}
                  />
                  <select
                    value={newResource.category}
                    onChange={(e) => setNewResource({...newResource, category: e.target.value})}
                  >
                    <option value="">Select Category</option>
                    <option value="Central Act">Central Act</option>
                    <option value="State Act">State Act</option>
                    <option value="Criminal Law">Criminal Law</option>
                    <option value="Guidelines">Guidelines</option>
                    <option value="Procedures">Procedures</option>
                  </select>
                  <textarea
                    placeholder="Description"
                    value={newResource.description}
                    onChange={(e) => setNewResource({...newResource, description: e.target.value})}
                  ></textarea>
                  <button onClick={addResource} className="submit-btn">Save Resource</button>
                </div>
              </div>
            )}

            <div className="resources-grid">
              {resources.map(resource => (
                <div key={resource.id} className="resource-card">
                  <div className="resource-header">
                    <h3>{resource.title}</h3>
                    <span className="resource-category">{resource.category}</span>
                  </div>
                  <p className="resource-desc">{resource.description}</p>
                  <div className="resource-footer">
                    <span className="last-updated">Last Updated: {resource.lastUpdated}</span>
                    <button className="resource-btn">View</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "documents" && (
          <div className="documents-content">
            <h2>Document Templates</h2>
            
            <div className="documents-grid">
              <div className="doc-card">
                <span className="doc-icon">📄</span>
                <h3>Protection Order Application</h3>
                <p>Template for filing protection orders under DV Act</p>
                <button className="download-btn">Download</button>
              </div>
              <div className="doc-card">
                <span className="doc-icon">📄</span>
                <h3>Complaint Letter</h3>
                <p>Template for filing complaints with police</p>
                <button className="download-btn">Download</button>
              </div>
              <div className="doc-card">
                <span className="doc-icon">📄</span>
                <h3>Affidavit Template</h3>
                <p>Standard affidavit format for DV cases</p>
                <button className="download-btn">Download</button>
              </div>
              <div className="doc-card">
                <span className="doc-icon">📄</span>
                <h3>Maintenance Application</h3>
                <p>Application for maintenance under CrPC 125</p>
                <button className="download-btn">Download</button>
              </div>
              <div className="doc-card">
                <span className="doc-icon">📄</span>
                <h3>Medical Report Form</h3>
                <p>Medical examination documentation template</p>
                <button className="download-btn">Download</button>
              </div>
              <div className="doc-card">
                <span className="doc-icon">📄</span>
                <h3>Incident Diary</h3>
                <p>Template for documenting abuse incidents</p>
                <button className="download-btn">Download</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LegalAdvisor;
