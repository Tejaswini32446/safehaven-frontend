import React, { useState } from "react";
import { useAuth } from "../App";
import "./Admin.css";

function Admin() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  const [users, setUsers] = useState([
    { id: 1, name: "Admin User", email: "admin@safehaven.org", role: "admin", status: "Active" },
    { id: 2, name: "John Counsellor", email: "john@safehaven.org", role: "counsellor", status: "Active" },
    { id: 3, name: "Jane Legal", email: "jane@safehaven.org", role: "legal", status: "Active" },
    { id: 4, name: "Survivor A", email: "survivor1@email.com", role: "survivor", status: "Active" },
    { id: 5, name: "Survivor B", email: "survivor2@email.com", role: "survivor", status: "Pending" },
  ]);

  const [content, setContent] = useState([
    { id: 1, title: "Emergency Contacts", type: "Resource", lastUpdated: "2024-01-15", status: "Published" },
    { id: 2, title: "Legal Rights Guide", type: "Article", lastUpdated: "2024-01-14", status: "Published" },
    { id: 3, title: "Safety Planning", type: "Resource", lastUpdated: "2024-01-13", status: "Published" },
    { id: 4, title: "Health Resources", type: "Article", lastUpdated: "2024-01-10", status: "Draft" },
  ]);

  const [securityLogs] = useState([
    { id: 1, action: "User Login", user: "admin@safehaven.org", ip: "192.168.1.1", time: "2024-01-20 10:30" },
    { id: 2, action: "Content Updated", user: "admin@safehaven.org", ip: "192.168.1.1", time: "2024-01-20 09:15" },
    { id: 3, action: "User Created", user: "admin@safehaven.org", ip: "192.168.1.1", time: "2024-01-19 14:20" },
    { id: 4, action: "Password Reset", user: "survivor1@email.com", ip: "192.168.1.45", time: "2024-01-19 11:00" },
  ]);

  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === "Active").length,
    totalContent: content.length,
    publishedContent: content.filter(c => c.status === "Published").length
  };

  const getRoleBadgeColor = (role) => {
    switch(role) {
      case "admin": return "#7b1fa2";
      case "counsellor": return "#11998e";
      case "legal": return "#434343";
      case "survivor": return "#667eea";
      default: return "#6c757d";
    }
  };

  const getStatusBadgeColor = (status) => {
    return status === "Active" ? "#28a745" : status === "Pending" ? "#ffc107" : "#6c757d";
  };

  const addUser = () => {
    const newUser = {
      id: Date.now(),
      name: "New User",
      email: "newuser@email.com",
      role: "survivor",
      status: "Active"
    };
    setUsers([...users, newUser]);
    alert("New user added successfully!");
  };

  const publishContent = (id) => {
    setContent(content.map(item => 
      item.id === id ? { ...item, status: "Published" } : item
    ));
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="welcome-section">
          <h1>🔐 Admin Dashboard</h1>
          <p>Welcome, {user?.name || "Administrator"}</p>
        </div>
        <div className="header-actions">
          <button className="action-btn">⚙️ Settings</button>
          <button className="action-btn logout" onClick={logout}>🚪 Logout</button>
        </div>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          📊 Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          👥 User Management
        </button>
        <button 
          className={`tab-btn ${activeTab === "content" ? "active" : ""}`}
          onClick={() => setActiveTab("content")}
        >
          📝 Content Management
        </button>
        <button 
          className={`tab-btn ${activeTab === "security" ? "active" : ""}`}
          onClick={() => setActiveTab("security")}
        >
          🔒 Security
        </button>
        <button 
          className={`tab-btn ${activeTab === "reports" ? "active" : ""}`}
          onClick={() => setActiveTab("reports")}
        >
          📈 Reports
        </button>
      </div>

      <div className="admin-content">
        {activeTab === "dashboard" && (
          <div className="dashboard-content">
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <span className="stat-number">{stats.totalUsers}</span>
                  <span className="stat-label">Total Users</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <span className="stat-number">{stats.activeUsers}</span>
                  <span className="stat-label">Active Users</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📄</div>
                <div className="stat-info">
                  <span className="stat-number">{stats.totalContent}</span>
                  <span className="stat-label">Total Content</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🌐</div>
                <div className="stat-info">
                  <span className="stat-number">{stats.publishedContent}</span>
                  <span className="stat-label">Published</span>
                </div>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="dash-card">
                <h3>📊 User Distribution</h3>
                <div className="user-distribution">
                  <div className="distribution-item">
                    <span className="role">Admin</span>
                    <div className="bar-container">
                      <div className="bar" style={{ width: "10%", background: "#7b1fa2" }}></div>
                    </div>
                    <span className="count">{users.filter(u => u.role === "admin").length}</span>
                  </div>
                  <div className="distribution-item">
                    <span className="role">Counsellor</span>
                    <div className="bar-container">
                      <div className="bar" style={{ width: "20%", background: "#11998e" }}></div>
                    </div>
                    <span className="count">{users.filter(u => u.role === "counsellor").length}</span>
                  </div>
                  <div className="distribution-item">
                    <span className="role">Legal</span>
                    <div className="bar-container">
                      <div className="bar" style={{ width: "20%", background: "#434343" }}></div>
                    </div>
                    <span className="count">{users.filter(u => u.role === "legal").length}</span>
                  </div>
                  <div className="distribution-item">
                    <span className="role">Survivor</span>
                    <div className="bar-container">
                      <div className="bar" style={{ width: "50%", background: "#667eea" }}></div>
                    </div>
                    <span className="count">{users.filter(u => u.role === "survivor").length}</span>
                  </div>
                </div>
              </div>

              <div className="dash-card">
                <h3>📝 Recent Content Updates</h3>
                <div className="recent-content">
                  {content.slice(0, 4).map(item => (
                    <div key={item.id} className="content-item">
                      <span className="title">{item.title}</span>
                      <span className={`status ${item.status.toLowerCase()}`}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="dash-card full-width">
                <h3>🔒 Recent Security Activity</h3>
                <div className="security-activity">
                  {securityLogs.slice(0, 5).map(log => (
                    <div key={log.id} className="log-item">
                      <span className="action">{log.action}</span>
                      <span className="user">{log.user}</span>
                      <span className="ip">{log.ip}</span>
                      <span className="time">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="users-content">
            <div className="content-header">
              <h2>User Management</h2>
              <button className="add-btn" onClick={addUser}>+ Add User</button>
            </div>

            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>
                        <span 
                          className="role-badge"
                          style={{ backgroundColor: getRoleBadgeColor(u.role) }}
                        >
                          {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                        </span>
                      </td>
                      <td>
                        <span 
                          className="status-badge"
                          style={{ backgroundColor: getStatusBadgeColor(u.status) }}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td>
                        <button className="edit-btn">Edit</button>
                        <button className="delete-btn">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "content" && (
          <div className="content-management">
            <div className="content-header">
              <h2>Content Management</h2>
              <button className="add-btn">+ Add Content</button>
            </div>

            <div className="content-grid">
              {content.map(item => (
                <div key={item.id} className="content-card">
                  <div className="content-header-row">
                    <h3>{item.title}</h3>
                    <span className={`status-badge ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="content-type">{item.type}</p>
                  <p className="content-date">Last Updated: {item.lastUpdated}</p>
                  <div className="content-actions">
                    {item.status === "Draft" && (
                      <button onClick={() => publishContent(item.id)} className="publish-btn">
                        Publish
                      </button>
                    )}
                    <button className="edit-content-btn">Edit</button>
                    <button className="delete-content-btn">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div className="security-content">
            <h2>Security & Logs</h2>
            
            <div className="security-grid">
              <div className="security-card">
                <h3>🔐 Data Security Status</h3>
                <div className="security-status">
                  <div className="status-item secure">
                    <span className="icon">✓</span>
                    <span>Encryption Active</span>
                  </div>
                  <div className="status-item secure">
                    <span className="icon">✓</span>
                    <span>SSL Certificate Valid</span>
                  </div>
                  <div className="status-item secure">
                    <span className="icon">✓</span>
                    <span>Backup Enabled</span>
                  </div>
                  <div className="status-item secure">
                    <span className="icon">✓</span>
                    <span>Access Controls Active</span>
                  </div>
                </div>
              </div>

              <div className="security-card">
                <h3>📋 Activity Logs</h3>
                <div className="logs-list">
                  {securityLogs.map(log => (
                    <div key={log.id} className="log-entry">
                      <span className="log-action">{log.action}</span>
                      <span className="log-user">{log.user}</span>
                      <span className="log-ip">{log.ip}</span>
                      <span className="log-time">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="security-actions">
              <h3>Security Actions</h3>
              <div className="action-buttons">
                <button className="security-btn">🔄 Backup Database</button>
                <button className="security-btn">📊 View Access Logs</button>
                <button className="security-btn">⚠️ Security Audit</button>
                <button className="security-btn">🔑 Manage API Keys</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="reports-content">
            <h2>System Reports</h2>
            
            <div className="reports-grid">
              <div className="report-card">
                <span className="report-icon">📊</span>
                <h3>User Activity Report</h3>
                <p>Track user logins and system usage</p>
                <button className="generate-btn">Generate Report</button>
              </div>
              <div className="report-card">
                <span className="report-icon">📈</span>
                <h3>Content Performance</h3>
                <p>View content engagement metrics</p>
                <button className="generate-btn">Generate Report</button>
              </div>
              <div className="report-card">
                <span className="report-icon">👥</span>
                <h3>User Registration</h3>
                <p>New user registration statistics</p>
                <button className="generate-btn">Generate Report</button>
              </div>
              <div className="report-card">
                <span className="report-icon">🔒</span>
                <h3>Security Report</h3>
                <p>Security incidents and access logs</p>
                <button className="generate-btn">Generate Report</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
