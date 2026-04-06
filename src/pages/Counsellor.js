import React, { useState } from "react";
import { useAuth } from "../App";
import "./Counsellor.css";

function Counsellor() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  const [clients, setClients] = useState([
    { id: 1, name: "Client A", status: "Active", lastSession: "2024-01-20", progress: "Improving", nextSession: "2024-01-22" },
    { id: 2, name: "Client B", status: "New", lastSession: "2024-01-19", progress: "Initial Assessment", nextSession: "2024-01-21" },
    { id: 3, name: "Client C", status: "Active", lastSession: "2024-01-18", progress: "Stable", nextSession: "2024-01-23" },
    { id: 4, name: "Client D", status: "Follow-up", lastSession: "2024-01-17", progress: "Recovering", nextSession: "2024-01-24" },
  ]);

  const [sessionRequests, setSessionRequests] = useState([
    { id: 1, clientName: "Client A", requestDate: "2024-01-20", type: "Crisis", status: "Pending" },
    { id: 2, clientName: "Client B", requestDate: "2024-01-19", type: "Regular", status: "Pending" },
  ]);

  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);

  const addClient = () => {
    const newClient = {
      id: Date.now(),
      name: "New Client",
      status: "New",
      lastSession: new Date().toLocaleDateString(),
      progress: "Initial Assessment",
      nextSession: "TBD"
    };
    setClients([...clients, newClient]);
    alert("New client added successfully!");
  };

  const acceptRequest = (id) => {
    setSessionRequests(sessionRequests.map(req => 
      req.id === id ? { ...req, status: "Accepted" } : req
    ));
  };

  const declineRequest = (id) => {
    setSessionRequests(sessionRequests.filter(req => req.id !== id));
  };

  const addNote = () => {
    if (newNote.trim() && selectedClient) {
      setNotes([...notes, {
        id: Date.now(),
        clientId: selectedClient.id,
        clientName: selectedClient.name,
        note: newNote,
        date: new Date().toLocaleDateString()
      }]);
      setNewNote("");
    }
  };

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case "active": return "#28a745";
      case "new": return "#007bff";
      case "pending": return "#ffc107";
      case "accepted": return "#28a745";
      case "declined": return "#dc3545";
      default: return "#6c757d";
    }
  };

  const stats = {
    totalClients: clients.length,
    activeClients: clients.filter(c => c.status === "Active").length,
    pendingSessions: sessionRequests.filter(r => r.status === "Pending").length,
    sessionsThisWeek: 12
  };

  return (
    <div className="counsellor-page">
      <div className="counsellor-header">
        <div className="welcome-section">
          <h1>🩺 Counsellor Dashboard</h1>
          <p>Welcome, {user?.name || "Counsellor"}</p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-number">{stats.totalClients}</span>
            <span className="stat-label">Total Clients</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.activeClients}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.pendingSessions}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
      </div>

      <div className="counsellor-tabs">
        <button 
          className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          📊 Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === "clients" ? "active" : ""}`}
          onClick={() => setActiveTab("clients")}
        >
          👥 My Clients
        </button>
        <button 
          className={`tab-btn ${activeTab === "sessions" ? "active" : ""}`}
          onClick={() => setActiveTab("sessions")}
        >
          📅 Session Requests
        </button>
        <button 
          className={`tab-btn ${activeTab === "notes" ? "active" : ""}`}
          onClick={() => setActiveTab("notes")}
        >
          📝 Notes & Progress
        </button>
        <button 
          className={`tab-btn ${activeTab === "resources" ? "active" : ""}`}
          onClick={() => setActiveTab("resources")}
        >
          📚 Resources
        </button>
      </div>

      <div className="counsellor-content">
        {activeTab === "dashboard" && (
          <div className="dashboard-content">
            <div className="dashboard-grid">
              <div className="dash-card">
                <h3>📅 Today's Schedule</h3>
                <div className="schedule-list">
                  <div className="schedule-item">
                    <span className="time">09:00 AM</span>
                    <span className="client">Client A - Initial Assessment</span>
                  </div>
                  <div className="schedule-item">
                    <span className="time">11:00 AM</span>
                    <span className="client">Client B - Regular Session</span>
                  </div>
                  <div className="schedule-item">
                    <span className="time">02:00 PM</span>
                    <span className="client">Client C - Follow-up</span>
                  </div>
                </div>
              </div>

              <div className="dash-card">
                <h3>⚠️ Pending Requests</h3>
                <div className="requests-list">
                  {sessionRequests.filter(r => r.status === "Pending").map(req => (
                    <div key={req.id} className="request-item">
                      <div className="request-info">
                        <span className="client-name">{req.clientName}</span>
                        <span className="request-type">{req.type} Session</span>
                      </div>
                      <div className="request-actions">
                        <button onClick={() => acceptRequest(req.id)} className="accept-btn">✓</button>
                        <button onClick={() => declineRequest(req.id)} className="decline-btn">✗</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="dash-card">
                <h3>📈 Client Progress Overview</h3>
                <div className="progress-list">
                  {clients.slice(0, 4).map(client => (
                    <div key={client.id} className="progress-item">
                      <span className="client-name">{client.name}</span>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ 
                            width: client.progress === "Improving" ? "75%" : 
                                   client.progress === "Stable" ? "60%" :
                                   client.progress === "Recovering" ? "80%" : "30%" 
                          }}
                        ></div>
                      </div>
                      <span className="progress-label">{client.progress}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="dash-card">
                <h3>📊 Statistics</h3>
                <div className="stats-grid">
                  <div className="stat-box">
                    <span className="stat-num">{stats.sessionsThisWeek}</span>
                    <span className="stat-lbl">Sessions This Week</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-num">85%</span>
                    <span className="stat-lbl">Client Satisfaction</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "clients" && (
          <div className="clients-content">
            <div className="content-header">
              <h2>My Clients</h2>
              <button className="add-btn" onClick={addClient}>+ Add New Client</button>
            </div>
            
            <div className="clients-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Last Session</th>
                    <th>Progress</th>
                    <th>Next Session</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map(client => (
                    <tr key={client.id}>
                      <td>{client.name}</td>
                      <td>
                        <span 
                          className="status-badge"
                          style={{ backgroundColor: getStatusColor(client.status) }}
                        >
                          {client.status}
                        </span>
                      </td>
                      <td>{client.lastSession}</td>
                      <td>{client.progress}</td>
                      <td>{client.nextSession}</td>
                      <td>
                        <button 
                          className="action-btn view"
                          onClick={() => { setSelectedClient(client); setActiveTab("notes"); }}
                        >
                          View
                        </button>
                        <button className="action-btn schedule">Schedule</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "sessions" && (
          <div className="sessions-content">
            <h2>Session Requests</h2>
            
            <div className="requests-section">
              <h3>Pending Requests ({sessionRequests.filter(r => r.status === "Pending").length})</h3>
              <div className="requests-grid">
                {sessionRequests.filter(r => r.status === "Pending").map(req => (
                  <div key={req.id} className="request-card">
                    <div className="request-header">
                      <span className="client-name">{req.clientName}</span>
                      <span className={`request-type type-${req.type.toLowerCase()}`}>{req.type}</span>
                    </div>
                    <div className="request-details">
                      <p>📅 Request Date: {req.requestDate}</p>
                    </div>
                    <div className="request-actions-full">
                      <button onClick={() => acceptRequest(req.id)} className="accept-btn-full">
                        Accept Session
                      </button>
                      <button onClick={() => declineRequest(req.id)} className="decline-btn-full">
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="requests-section">
              <h3>Accepted Sessions</h3>
              <div className="requests-grid">
                {sessionRequests.filter(r => r.status === "Accepted").map(req => (
                  <div key={req.id} className="request-card accepted">
                    <div className="request-header">
                      <span className="client-name">{req.clientName}</span>
                      <span className="accepted-badge">✓ Accepted</span>
                    </div>
                    <p>Session scheduled for tomorrow</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "notes" && (
          <div className="notes-content">
            <h2>Session Notes & Progress Tracking</h2>
            
            <div className="notes-layout">
              <div className="client-selector">
                <h3>Select Client</h3>
                <div className="client-list">
                  {clients.map(client => (
                    <button
                      key={client.id}
                      className={`client-btn ${selectedClient?.id === client.id ? "active" : ""}`}
                      onClick={() => setSelectedClient(client)}
                    >
                      {client.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="notes-area">
                {selectedClient ? (
                  <>
                    <h3>Notes for {selectedClient.name}</h3>
                    <div className="add-note">
                      <textarea
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        placeholder="Add a session note..."
                        rows={4}
                      />
                      <button onClick={addNote} className="save-note-btn">Save Note</button>
                    </div>
                    <div className="notes-list">
                      {notes.filter(n => n.clientId === selectedClient.id).map(note => (
                        <div key={note.id} className="note-card">
                          <span className="note-date">{note.date}</span>
                          <p>{note.note}</p>
                        </div>
                      ))}
                      {notes.filter(n => n.clientId === selectedClient.id).length === 0 && (
                        <p className="no-notes">No notes yet for this client</p>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="select-prompt">Please select a client to view and add notes</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "resources" && (
          <div className="resources-content">
            <h2>Counselling Resources</h2>
            
            <div className="resources-grid">
              <div className="resource-card">
                <h3>📚 Training Materials</h3>
                <ul>
                  <li>Trauma-Informed Care Guide</li>
                  <li>CBT Techniques for DV Survivors</li>
                  <li>Crisis Intervention Protocols</li>
                  <li>Self-Care for Counselors</li>
                </ul>
              </div>

              <div className="resource-card">
                <h3>📋 Assessment Tools</h3>
                <ul>
                  <li>DASS-21 Depression Anxiety Stress Scale</li>
                  <li>PTSS-10 Post-Traumatic Stress Scale</li>
                  <li>Safety Assessment Checklist</li>
                  <li>Risk Assessment Form</li>
                </ul>
              </div>

              <div className="resource-card">
                <h3>🔗 External Resources</h3>
                <ul>
                  <li>National Domestic Violence Hotline</li>
                  <li>Mental Health Services Directory</li>
                  <li>Legal Aid Resources</li>
                  <li>Shelter Services Directory</li>
                </ul>
              </div>

              <div className="resource-card">
                <h3>📝 Templates</h3>
                <ul>
                  <li>Session Report Template</li>
                  <li>Progress Note Template</li>
                  <li>Referral Form</li>
                  <li>Case Closure Form</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Counsellor;
