import React, { useState } from 'react';
import { Heart, Activity, CheckCircle, AlertCircle, Clock, History, Droplet, UserCheck } from 'lucide-react';
import './Donate.css';

const MOCK_RECENT_DONORS = [
  { id: 1, name: 'Alex Thompson', bloodGroup: 'O+', lastSeen: '5 mins ago', history: '3 donations (Last: Jan 2026)', location: 'City Center' },
  { id: 2, name: 'Sarah Jenkins', bloodGroup: 'A-', lastSeen: '12 mins ago', history: '1 donation (Last: Nov 2025)', location: 'West End' },
  { id: 3, name: 'David Chen', bloodGroup: 'B+', lastSeen: '1 hour ago', history: '5 donations (Last: Oct 2025)', location: 'North District' },
  { id: 4, name: 'Emily White', bloodGroup: 'AB-', lastSeen: '3 hours ago', history: 'First time donor', location: 'South Hills' },
];

const Donate = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bloodGroup: '',
    location: '',
    lastDonated: '',
  });
  
  const [submitted, setSubmitted] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="donate-container success-state">
        <div className="success-card glass-panel animate-fade-in">
          <CheckCircle size={64} className="success-icon" />
          <h2>Thank You, Hero!</h2>
          <p>Your donor profile has been successfully created. You will be notified when someone in your area urgently needs your blood type.</p>
          <button className="btn btn-primary mt-4" onClick={() => setSubmitted(false)}>
            Register Another Donor
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="donate-container">
      <div className="container donate-content">
        <div className="registration-info animate-fade-in">
          <h1>Become a <span className="text-gradient">Lifesaver</span></h1>
          <p className="subtitle">
            Every drop counts. Register as a donor today and be part of a network that saves lives during critical emergencies.
          </p>
          
          <div className="info-cards">
             <div className="info-card glass-panel">
               <Heart className="info-icon icon-red" />
               <h4>1 Donation = 3 Lives</h4>
               <p>A single pint of blood can save up to three lives.</p>
             </div>
             
             <div className="info-card glass-panel delay-100">
               <Activity className="info-icon icon-blue" />
               <h4>Quick & Safe</h4>
               <p>The donation process takes only about 10-15 minutes.</p>
             </div>
          </div>
          
          <div className="alert-box glass-panel mt-4">
             <AlertCircle className="icon-warning" size={24} />
             <div>
               <strong>Eligibility:</strong> Must be 18+ years old, weight &gt; 50kg, and generally healthy.
             </div>
          </div>
        </div>

        <div className="registration-form-container glass-panel animate-fade-in delay-200">
          <h2>Donor Registration</h2>
          <form onSubmit={handleSubmit} className="registration-form">
            <div className="form-row">
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  className="input-field" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="input-group">
                <label className="input-label">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  className="input-field" 
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input 
                type="email" 
                name="email"
                className="input-field" 
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-row">
              <div className="input-group">
                <label className="input-label">Blood Group</label>
                <select 
                  name="bloodGroup" 
                  className="input-field select-field"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select Group</option>
                  {bloodGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Location / City</label>
                <input 
                  type="text" 
                  name="location"
                  className="input-field" 
                  placeholder="e.g. New York"
                  value={formData.location}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Last Donation Date (Optional)</label>
              <input 
                type="date" 
                name="lastDonated"
                className="input-field" 
                value={formData.lastDonated}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
              Complete Registration
            </button>
          </form>
        </div>
      </div>
      
      {/* Recent Donors Section */}
      <div className="container recent-donors-section animate-fade-in delay-300">
        <div className="section-header">
          <h2><span className="text-gradient">Recent Donors</span> in your Network</h2>
          <p>Join these everyday heroes who are actively saving lives.</p>
        </div>
        
        <div className="donor-grid">
          {MOCK_RECENT_DONORS.map(donor => (
             <div key={donor.id} className="donor-list-card glass-panel bounce-hover">
                <div className="donor-card-top">
                   <div className="donor-avatar">
                     <UserCheck size={24} />
                   </div>
                   <div className="donor-basic-info">
                     <h4>{donor.name}</h4>
                     <span className="donor-location">{donor.location}</span>
                   </div>
                   <div className="blood-group-badge">
                     {donor.bloodGroup}
                   </div>
                </div>
                
                <div className="donor-card-stats">
                   <div className="stat-row">
                      <Clock size={16} className="text-primary" />
                      <span className="stat-text">Active: <strong>{donor.lastSeen}</strong></span>
                   </div>
                   <div className="stat-row">
                      <History size={16} className="text-blue" />
                      <span className="stat-text">{donor.history}</span>
                   </div>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Donate;
