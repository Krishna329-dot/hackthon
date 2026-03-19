import React, { useState } from 'react';
import { MapPin, Phone, Clock, Droplet } from 'lucide-react';
import MapComponent from '../components/MapComponent';
import './MapView.css';

// Dummy blood bank locations around central Delhi coordinates
const MOCK_BLOOD_BANKS = [
  { id: 1, title: 'Lifeline Blood Bank', lat: 28.6139, lng: 77.2090, address: 'Connaught Place, New Delhi', phone: '+91 98765 43210', availableTypes: ['A+', 'O+', 'B-'], openHours: '24/7' },
  { id: 2, title: 'Red Cross Society', lat: 28.6200, lng: 77.2150, address: 'Sansad Marg, New Delhi', phone: '+91 11234 56789', availableTypes: ['O-', 'AB+', 'A-', 'B+'], openHours: '8:00 AM - 8:00 PM' },
  { id: 3, title: 'Sanjeevani Blood Centre', lat: 28.6180, lng: 77.2250, address: 'Barakhamba Road, New Delhi', phone: '+91 99887 76655', availableTypes: ['O+', 'B+', 'AB-'], openHours: '9:00 AM - 6:00 PM' },
  { id: 4, title: 'City Hospital Blood Bank', lat: 28.6050, lng: 77.2000, address: 'India Gate Circle, New Delhi', phone: '+91 91234 56780', availableTypes: ['A+', 'A-', 'O+'], openHours: '24/7' },
];

const MapView = () => {
  const [selectedBank, setSelectedBank] = useState(null);

  return (
    <div className="map-page-container">
      <div className="map-header">
        <h2><span className="text-gradient">Blood Banks</span> Near You</h2>
        <p>Find real-time blood availability at nearby centers.</p>
      </div>
      
      <div className="map-content-wrapper">
        <div className="map-sidebar glass-panel">
           <div className="sidebar-header">
              <h3>Available Centers ({MOCK_BLOOD_BANKS.length})</h3>
           </div>
           
           <div className="bank-list">
              {MOCK_BLOOD_BANKS.map(bank => (
                 <div 
                   key={bank.id} 
                   className={`bank-card ${selectedBank?.id === bank?.id ? 'selected' : ''}`}
                   onClick={() => setSelectedBank(bank)}
                 >
                    <div className="bank-title-row">
                       <h4>{bank.title}</h4>
                       {bank.openHours === '24/7' && <span className="badge-24-7">24/7</span>}
                    </div>
                    
                    <div className="bank-detail-row">
                       <MapPin size={14} className="text-muted" />
                       <span>{bank.address}</span>
                    </div>
                    
                    <div className="bank-detail-row">
                       <Phone size={14} className="text-muted" />
                       <span>{bank.phone}</span>
                    </div>

                    <div className="bank-detail-row text-primary">
                       <Clock size={14} />
                       <span>{bank.openHours}</span>
                    </div>

                    <div className="blood-types-container mt-2">
                       {bank.availableTypes.map(type => (
                          <div key={type} className="mini-blood-badge">
                             <Droplet size={10} /> {type}
                          </div>
                       ))}
                    </div>
                 </div>
              ))}
           </div>
        </div>

        <div className="map-full-placeholder">
            <MapComponent 
              center={selectedBank ? [selectedBank.lat, selectedBank.lng] : [28.61, 77.23]}
              zoom={selectedBank ? 14 : 12}
              markers={MOCK_BLOOD_BANKS}
              style={{ width: '100%', height: '100%', minHeight: '600px', borderRadius: '24px' }} 
            />
        </div>
      </div>
    </div>
  );
};

export default MapView;
