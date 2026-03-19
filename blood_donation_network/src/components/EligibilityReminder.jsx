import React, { useState, useEffect } from 'react';
import { Calendar, HeartPulse, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import './EligibilityReminder.css';

const EligibilityReminder = () => {
  // Mock states to showcase both "Countdown" and "Eligible" features
  const [isEligible, setIsEligible] = useState(false);
  const [daysRemaining, setDaysRemaining] = useState(7);

  // Toggle for demonstration purposes
  const toggleEligibility = () => setIsEligible(!isEligible);

  const healthTips = [
    "Drink an extra 4 glasses (32 oz) of fluids today.",
    "Avoid strenuous physical activity or heavy lifting for the next 24 hours.",
    "Eat iron-rich foods like spinach, meat, or beans to replenish stores."
  ];

  return (
    <div className="eligibility-widget animate-fade-in delay-100">
      <div className={`widget-card glass-panel ${isEligible ? 'eligible-theme' : 'countdown-theme'}`}>
        {/* Header Toggle (For Demo) */}
        <div className="widget-header">
           <h3 className="widget-title">
             {isEligible ? (
                <><CheckCircle2 className="title-icon icon-success" /> Donation Status</>
             ) : (
                <><Clock className="title-icon icon-warning" /> Next Donation Tracking</>
             )}
           </h3>
           <button className="btn btn-outline demo-toggle-btn" onClick={toggleEligibility}>
             Demo Toggle Status
           </button>
        </div>

        {/* Main Content Area */}
        <div className="widget-body">
           {!isEligible ? (
             <div className="countdown-section">
                <div className="countdown-circle">
                   <div className="countdown-number text-gradient">{daysRemaining}</div>
                   <div className="countdown-label">Days Left</div>
                </div>
                <div className="countdown-info">
                   <h4>You're eligible again in {daysRemaining} days!</h4>
                   <p>Your body is still replenishing its iron stores from your last heroic donation.</p>
                   <div className="progress-bar-container mt-2">
                     <div className="progress-bar" style={{ width: '92%', background: 'var(--warning)' }}></div>
                   </div>
                </div>
             </div>
           ) : (
             <div className="eligible-section animate-zoom-in">
                <div className="eligible-icon-wrapper">
                   <HeartPulse size={48} className="animate-pulse icon-success" />
                </div>
                <div className="eligible-info">
                   <h4 className="text-success">3 Months Complete – Ready to Donate?</h4>
                   <p>Your cooling period is over! Thousands of patients are waiting for heroes like you.</p>
                   <button className="btn btn-primary mt-2">
                      Schedule Donation Now
                   </button>
                </div>
             </div>
           )}
        </div>

        {/* Post-Donation Health Tips (always good to show if recently donated or just as general tips) */}
        <div className="health-tips-section">
           <div className="tips-header">
             <AlertCircle size={16} className="text-blue" />
             <h5>Post-Donation Health Tips</h5>
           </div>
           <ul className="tips-list">
             {healthTips.map((tip, index) => (
                <li key={index}>
                  <div className="tip-bullet"></div>
                  {tip}
                </li>
             ))}
           </ul>
        </div>
      </div>
    </div>
  );
};

export default EligibilityReminder;
