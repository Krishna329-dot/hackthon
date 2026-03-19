import React from 'react';
import { 
  BarChart3, Users, AlertCircle, CheckCircle, 
  Activity, Settings, ShieldAlert, Cpu, Heart,
  Search, MoreVertical, Bell
} from 'lucide-react';
import './Admin.css';

const MOCK_REQUESTS = [
  { id: 'REQ-011', hospital: 'City General', blood: 'B+', type: 'Platelets', status: 'Critical', time: '10 min ago' },
  { id: 'REQ-012', hospital: 'Metro Tech Clinic', blood: 'O-', type: 'Full Blood', status: 'High', time: '1 hr ago' },
  { id: 'REQ-013', hospital: 'St. Judes', blood: 'A+', type: 'Plasma', status: 'Normal', time: '3 hrs ago' },
  { id: 'REQ-014', hospital: 'Apollo Heart Center', blood: 'AB+', type: 'RBC', status: 'Critical', time: '5 hrs ago' },
];

const MOCK_DONORS = [
  { id: 'D-882', name: 'John Doe', blood: 'O+', location: 'Downtown', rank: 'Gold' },
  { id: 'D-883', name: 'Sarah Jenkins', blood: 'A-', location: 'West End', rank: 'Silver' },
  { id: 'D-884', name: 'Mike Ross', blood: 'B+', location: 'Uptown', rank: 'Bronze' },
  { id: 'D-885', name: 'Rachel Zane', blood: 'AB-', location: 'East Side', rank: 'New' },
];

const Admin = () => {
  return (
    <div className="admin-container">
      <div className="container">
        
        <div className="admin-header animate-fade-in">
          <h1><ShieldAlert className="text-primary" size={32} /> Control Center</h1>
          <div className="admin-badges">
            <div className="admin-badge status-live">
              <span className="live-indicator"></span> System Online
            </div>
            <div className="admin-badge">
              <Bell size={16} /> 3 Alerts
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="admin-stats-grid animate-fade-in delay-100">
           <div className="admin-stat-card glass-panel" style={{ color: '#3b82f6' }}>
              <div className="stat-icon-wrapper"><Users size={24} /></div>
              <div className="stat-info">
                 <div className="stat-val">5,204</div>
                 <div className="stat-label">Total Verified Donors</div>
              </div>
           </div>
           <div className="admin-stat-card glass-panel" style={{ color: '#ef4444' }}>
              <div className="stat-icon-wrapper"><AlertCircle size={24} /></div>
              <div className="stat-info">
                 <div className="stat-val">12</div>
                 <div className="stat-label">Active Emergencies</div>
              </div>
           </div>
           <div className="admin-stat-card glass-panel" style={{ color: '#10b981' }}>
              <div className="stat-icon-wrapper"><Heart size={24} /></div>
              <div className="stat-info">
                 <div className="stat-val">1,245</div>
                 <div className="stat-label">Lives Saved (All Time)</div>
              </div>
           </div>
           <div className="admin-stat-card glass-panel" style={{ color: '#8b5cf6' }}>
              <div className="stat-icon-wrapper"><Cpu size={24} /></div>
              <div className="stat-info">
                 <div className="stat-val">99.9%</div>
                 <div className="stat-label">AI Match Accuracy</div>
              </div>
           </div>
        </div>

        <div className="admin-content-grid animate-fade-in delay-200">
          
          {/* Main Table Area */}
          <div className="admin-main-col">
            <div className="admin-panel-section glass-panel mb-4">
               <div className="panel-header">
                 <h3><Activity size={20} className="text-secondary" /> Live Emergency Requests</h3>
                 <button className="btn btn-outline" style={{padding: '0.4rem 1rem', fontSize: '0.85rem'}}>View All</button>
               </div>
               <div className="table-responsive">
                 <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Hospital</th>
                        <th>Requirements</th>
                        <th>Urgency</th>
                        <th>Time</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_REQUESTS.map(req => (
                        <tr key={req.id}>
                          <td>{req.id}</td>
                          <td>{req.hospital}</td>
                          <td><strong>{req.blood}</strong> <span style={{color: '#94a3b8', fontSize: '0.85rem'}}>({req.type})</span></td>
                          <td>
                             <span className={`status-pill ${
                               req.status === 'Critical' ? 'status-urg' : 
                               req.status === 'High' ? 'status-high' : 'status-norm'
                             }`}>{req.status}</span>
                          </td>
                          <td style={{color: '#94a3b8'}}>{req.time}</td>
                          <td><button className="action-btn"><MoreVertical size={16} /></button></td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               </div>
            </div>

            <div className="admin-panel-section glass-panel">
               <div className="panel-header">
                 <h3><Users size={20} className="text-primary" /> Recent Donor Registrations</h3>
                 <div className="relative">
                   <Search size={16} style={{position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8'}} />
                   <input type="text" placeholder="Search donors..." style={{background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.4rem 1rem 0.4rem 2rem', borderRadius: '6px', color: 'white'}} />
                 </div>
               </div>
               <div className="table-responsive">
                 <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Donor Name</th>
                        <th>Blood</th>
                        <th>Location</th>
                        <th>Rank Rank</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_DONORS.map(donor => (
                        <tr key={donor.id}>
                          <td><strong>{donor.name}</strong><br/><small style={{color: '#94a3b8'}}>{donor.id}</small></td>
                          <td className="text-primary" style={{fontWeight: 'bold', fontSize: '1.1rem'}}>{donor.blood}</td>
                          <td>{donor.location}</td>
                          <td>{donor.rank}</td>
                          <td>
                            <button className="action-btn" style={{color: '#10b981'}}><CheckCircle size={18} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="admin-side-col">
            <div className="admin-panel-section glass-panel">
              <div className="panel-header">
                 <h3><Cpu size={20} className="text-secondary" /> AI Operations</h3>
              </div>
              <div className="action-list">
                 
                 <div className="quick-action-card">
                   <div className="qa-icon"><BarChart3 size={24} /></div>
                   <div className="qa-info">
                     <h4>Run Match Algorithm</h4>
                     <p>Force the AI to re-scan all 5k donors for current active emergencies.</p>
                   </div>
                 </div>

                 <div className="quick-action-card">
                   <div className="qa-icon" style={{color: '#10b981'}}><CheckCircle size={24} /></div>
                   <div className="qa-info">
                     <h4>Verify Pending Reports</h4>
                     <p>Approve AI-extracted data from 14 newly uploaded hospital prescriptions.</p>
                   </div>
                 </div>

                 <div className="quick-action-card">
                   <div className="qa-icon" style={{color: '#eab308'}}><Settings size={24} /></div>
                   <div className="qa-info">
                     <h4>System Settings</h4>
                     <p>Adjust the auto-escalation timers and broadcast radii limits.</p>
                   </div>
                 </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Admin;
