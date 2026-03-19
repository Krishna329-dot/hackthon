import React, { useState, useEffect } from 'react';
import { AlertTriangle, MapPin, X } from 'lucide-react';
import './GlobalAlert.css';

const GlobalAlert = () => {
  const [alertData, setAlertData] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Listen for the custom global event
    const handleEmergencyAlert = (event) => {
      setAlertData(event.detail);
      setIsVisible(true);

      // Auto dismiss after 10 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 10000);
    };

    window.addEventListener('emergency-broadcast', handleEmergencyAlert);

    return () => {
      window.removeEventListener('emergency-broadcast', handleEmergencyAlert);
    };
  }, []);

  if (!isVisible || !alertData) return null;

  return (
    <div className="global-alert-overlay">
      <div className="global-alert-card glass-panel animate-slide-down">
        <button className="close-alert-btn" onClick={() => setIsVisible(false)}>
          <X size={20} />
        </button>
        
        <div className="alert-header">
          <div className="alert-icon pulse-red">
            <AlertTriangle size={28} />
          </div>
          <div className="alert-title">
             <h3>URGENT: Blood Needed ({alertData.bloodGroup})</h3>
             <span className={`urgency-badge ${alertData.urgency.toLowerCase()}`}>
               {alertData.urgency} Priority
             </span>
          </div>
        </div>

        <div className="alert-details">
          <p>
            A patient at <strong>{alertData.hospital}</strong> requires immediate blood components.
          </p>
          <div className="alert-location">
            <MapPin size={16} /> Broadcasted to Donors Nationwide
          </div>
        </div>

      </div>
    </div>
  );
};

export default GlobalAlert;
