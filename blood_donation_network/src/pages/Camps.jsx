import React, { useState } from 'react';
import { Calendar, MapPin, Users, Clock, CheckCircle } from 'lucide-react';
import './Camps.css';

const MOCK_CAMPS = [
  {
    id: 1,
    name: 'Red Cross Mega Drive',
    organizer: 'Indian Red Cross Society',
    location: 'Connaught Place, New Delhi',
    date: 'March 25, 2026',
    time: '09:00 AM - 04:00 PM',
    target: 500,
    registered: 342,
    type: 'NGO'
  },
  {
    id: 2,
    name: 'TechPark Corporate Blood Drive',
    organizer: 'Infosys Foundation',
    location: 'Electronic City, Bangalore',
    date: 'March 28, 2026',
    time: '10:00 AM - 05:00 PM',
    target: 200,
    registered: 180,
    type: 'Corporate'
  },
  {
    id: 3,
    name: 'University Youth Drive',
    organizer: 'NSS Unit - Delhi University',
    location: 'North Campus, DU',
    date: 'April 2, 2026',
    time: '09:00 AM - 02:00 PM',
    target: 300,
    registered: 120,
    type: 'College'
  }
];

const Camps = () => {
  const [registeredCampIds, setRegisteredCampIds] = useState([]);

  const handleRegister = (id) => {
    setRegisteredCampIds(prev => [...prev, id]);
  };

  return (
    <div className="camps-page">
      <div className="container camps-container">
        <div className="camps-header animate-fade-in">
          <h1>Upcoming <span className="text-gradient">Blood Donation Camps</span></h1>
          <p>Find nearby blood drives organized by NGOs, colleges, and corporate offices. Book your slot today and save lives together.</p>
        </div>

        <div className="camps-grid">
          {MOCK_CAMPS.map((camp, idx) => {
             const isRegistered = registeredCampIds.includes(camp.id);
             return (
               <div key={camp.id} className={`camp-card glass-panel hover-lift delay-${(idx + 1) * 100}`}>
                 <div className="camp-card-badge">{camp.type}</div>
                 <h3>{camp.name}</h3>
                 <p className="camp-organizer">Organized by: {camp.organizer}</p>
                 
                 <div className="camp-details">
                    <div className="detail-item">
                       <MapPin size={18} className="text-primary" />
                       <span>{camp.location}</span>
                    </div>
                    <div className="detail-item">
                       <Calendar size={18} className="text-blue" />
                       <span>{camp.date}</span>
                    </div>
                    <div className="detail-item">
                       <Clock size={18} className="text-warning" />
                       <span>{camp.time}</span>
                    </div>
                 </div>

                 <div className="camp-stats">
                    <div className="stat-label">
                       <Users size={16} /> Registrations: {isRegistered ? camp.registered + 1 : camp.registered} / {camp.target}
                    </div>
                    <div className="progress-bar-bg" style={{height: '6px'}}>
                       <div 
                         className="progress-bar-fill" 
                         style={{width: `${Math.min(((isRegistered ? camp.registered + 1 : camp.registered) / camp.target) * 100, 100)}%`}}
                       ></div>
                    </div>
                 </div>

                 <div className="camp-card-actions">
                   {isRegistered ? (
                     <button className="btn btn-outline success-btn" disabled>
                       <CheckCircle size={18} /> Slot Booked
                     </button>
                   ) : (
                     <button className="btn btn-primary" onClick={() => handleRegister(camp.id)}>
                       Book Time Slot
                     </button>
                   )}
                 </div>
               </div>
             );
          })}
        </div>
      </div>
    </div>
  );
};

export default Camps;
