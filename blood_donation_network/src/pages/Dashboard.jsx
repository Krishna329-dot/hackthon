import React from 'react';
import { AlertTriangle, Clock, MapPin, Target, Share2, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import EligibilityReminder from '../components/EligibilityReminder';
import './Dashboard.css';

const EMERGENCY_REQUESTS = [
  {
    id: 1,
    patientName: 'Anonymous Patient',
    bloodGroup: 'O-',
    units: 3,
    hospital: 'Metro General Hospital, Ward 4',
    urgency: 'Critical',
    timePosted: '10 mins ago',
    fulfilled: 0,
  },
  {
    id: 2,
    patientName: 'James Wilson',
    bloodGroup: 'A+',
    units: 2,
    hospital: 'City Medical Center, Surgery',
    urgency: 'High',
    timePosted: '1 hour ago',
    fulfilled: 1,
  },
  {
    id: 3,
    patientName: 'Emma Thompson',
    bloodGroup: 'B-',
    units: 1,
    hospital: 'Westside Clinic',
    urgency: 'Medium',
    timePosted: '3 hours ago',
    fulfilled: 0,
  }
];

const Dashboard = () => {
  const navigate = useNavigate();
  return (
    <div className="dashboard-container">
      <div className="container">
        <div className="dashboard-header animate-fade-in">
          <div className="header-title">
            <span className="live-pulse"></span>
            <h1>Emergency <span className="text-gradient">Alert Board</span></h1>
          </div>
          <p>Real-time urgent requests for blood donations from nearby hospitals and patients.</p>
        </div>

        <div className="action-bar glass-panel animate-fade-in delay-100">
          <div className="action-stats">
            <div className="stat-item">
               <span className="stat-label">Active Requests</span>
               <span className="stat-value">{EMERGENCY_REQUESTS.length}</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
               <span className="stat-label">Lives Saved Today</span>
               <span className="stat-value text-success">14</span>
            </div>
          </div>
          <button className="btn btn-primary alert-btn" onClick={() => navigate('/request')}>
            <AlertTriangle size={20} /> Post Emergency Request
          </button>
        </div>

        {/* Eligibility Auto-Reminder + Countdown */}
        <EligibilityReminder />

        {/* Predictive AI Section */}
        <div className="predictive-ai-section glass-panel animate-fade-in delay-100" style={{ marginBottom: '3rem', borderLeft: '4px solid #a855f7' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
             <Activity size={24} style={{ color: '#a855f7' }} className="animate-pulse" />
             <h2 style={{ fontSize: '1.5rem', margin: 0 }}>AI Shortage Predictor</h2>
           </div>
           
           <div className="prediction-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div className="prediction-card" style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(168, 85, 247, 0.3)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h4 style={{ color: '#fca5a5', marginBottom: '0.5rem' }}>High Probability Shortage</h4>
                      <h3>New Delhi — <span style={{ color: '#ef4444' }}>O- Blood</span></h3>
                    </div>
                    <div style={{ background: '#ef4444', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                      48 Hrs
                    </div>
                 </div>
                 
                 <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '1rem 0' }}>
                    <strong>Reason:</strong> Upcoming Dengue Season + Low current stock across 4 major hospitals in South Delhi.
                 </div>
                 
                 <button className="btn btn-outline" style={{ width: '100%', borderColor: '#a855f7', color: '#a855f7' }}>
                    Proactively Notify 120 O- Donors
                 </button>
              </div>

              <div className="prediction-card" style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(168, 85, 247, 0.3)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h4 style={{ color: '#fcd34d', marginBottom: '0.5rem' }}>Medium Probability Shortage</h4>
                      <h3>Mumbai — <span style={{ color: '#f59e0b' }}>Platelets (A+)</span></h3>
                    </div>
                    <div style={{ background: '#f59e0b', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                      72 Hrs
                    </div>
                 </div>
                 
                 <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '1rem 0' }}>
                    <strong>Reason:</strong> Historical data shows 40% spike in Platelet requirements during monsoon outbreaks.
                 </div>
                 
                 <button className="btn btn-outline" style={{ width: '100%', borderColor: '#a855f7', color: '#a855f7' }}>
                    Alert Trust Circles
                 </button>
              </div>
           </div>
        </div>

        <h3 className="animate-fade-in delay-200" style={{ marginBottom: '1.5rem' }}>Current Emergency Requests</h3>
        
        <div className="requests-grid animate-fade-in delay-200">
          {EMERGENCY_REQUESTS.map((req) => (
            <div key={req.id} className={`request-card glass-panel bounce-hover border-${req.urgency.toLowerCase()}`}>
              <div className="urgency-badge">
                {req.urgency === 'Critical' && <AlertTriangle size={16} />}
                {req.urgency} Priority
              </div>
              
              <div className="req-header">
                <div>
                  <h3 className="patient-name">{req.patientName}</h3>
                  <div className="time-posted">
                    <Clock size={14} /> {req.timePosted}
                  </div>
                </div>
                <div className="blood-group-large">
                  {req.bloodGroup}
                </div>
              </div>

              <div className="req-details">
                <div className="req-detail-item">
                  <MapPin size={18} className="detail-icon" />
                  <span>{req.hospital}</span>
                </div>
                <div className="req-detail-item">
                  <Target size={18} className="detail-icon" />
                  <span>Need: {req.units} Units (Fulfilled: {req.fulfilled})</span>
                </div>
              </div>

              <div className="progress-bar-container">
                <div 
                  className="progress-bar" 
                  style={{width: `${(req.fulfilled / req.units) * 100}%`}}
                ></div>
              </div>

              <div className="req-actions">
                <button className="btn btn-primary accept-btn">
                  <Check size={18} /> I Can Donate
                </button>
                <button className="btn btn-outline share-btn">
                  <Share2 size={18} /> Share
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
