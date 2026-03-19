import React from 'react';
import { ShieldCheck, Zap, HeartHandshake, FileSearch, ShieldAlert, BadgeCheck, Users, Target, Activity, Settings, BrainCircuit, Droplet, Clock, CheckCircle, Navigation, Search, Check } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      {/* Hero Section / ABOUT LIFEDROP */}
      <section className="about-hero">
        <div className="container text-center animate-fade-in">
          <div className="badge mb-4 mx-auto" style={{justifyContent: 'center', width: 'fit-content'}}>
            <HeartHandshake size={16} /> 
            Discover LifeDrop
          </div>
          <h1>About <span className="text-gradient">LifeDrop</span></h1>
          <p className="about-subtitle">
            <strong>LifeDrop</strong> is a smart and reliable blood donation platform designed to provide not just blood, but the exact component required such as platelets, plasma, and RBCs. It focuses on speed, accuracy, and trust to handle real-life medical emergencies more effectively.
          </p>
        </div>
      </section>

      {/* Our Approach (Timeline) */}
      <section className="approach-section container">
        <h2 className="section-title text-center">Our <span className="text-gradient">Approach</span></h2>
        <p className="text-center mb-5" style={{color: 'var(--text-muted)'}}>LifeDrop follows a structured and secure process:</p>
        <div className="approach-timeline animate-fade-in delay-200">
          
          <div className="timeline-step">
            <div className="step-number">1</div>
            <div className="step-content glass-panel">
               <h4>Raise Request</h4>
               <p>User raises a request and uploads a medical report.</p>
            </div>
          </div>
          
          <div className="timeline-step">
            <div className="step-number">2</div>
            <div className="step-content glass-panel">
               <h4>Verification</h4>
               <p>System verifies the report (authenticity & originality).</p>
            </div>
          </div>
          
          <div className="timeline-step">
            <div className="step-number">3</div>
            <div className="step-content glass-panel">
               <h4>Identification</h4>
               <p>System identifies the exact blood or component required.</p>
            </div>
          </div>

          <div className="timeline-step">
            <div className="step-number">4</div>
            <div className="step-content glass-panel">
               <h4>Connect Banks</h4>
               <p>Connects with nearby blood banks.</p>
            </div>
          </div>

          <div className="timeline-step">
            <div className="step-number">5</div>
            <div className="step-content glass-panel">
               <h4>Donor Ping</h4>
               <p>If unavailable → connects to active and recently active donors.</p>
            </div>
          </div>

          <div className="timeline-step">
            <div className="step-number">6</div>
            <div className="step-content glass-panel">
               <h4>Expand Search</h4>
               <p>If still not found → expands the search range.</p>
            </div>
          </div>

          <div className="timeline-step final-step">
            <div className="step-number bg-primary"><Zap color="white" size={20} /></div>
            <div className="step-content glass-panel border-primary">
               <h4 className="text-primary">Fulfillment</h4>
               <p>Best match is delivered quickly and safely.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Smart System */}
      <section className="smart-system-section container animate-fade-in delay-300">
        <div className="smart-system-grid">
           <div className="smart-text">
             <h2 style={{fontSize: '2rem', marginBottom: '1rem'}}>Smart <span className="text-gradient">System</span></h2>
             <p className="mb-4" style={{color: '#94a3b8', lineHeight: '1.6'}}>
               Our platform combines user flexibility with intelligent automation:
             </p>
             <ul className="smart-list">
               <li><BadgeCheck size={18} className="text-primary" /> Medical report is mandatory for every request</li>
               <li><ShieldCheck size={18} className="text-primary" /> System verifies report authenticity before processing</li>
               <li><Settings size={18} className="text-primary" /> Users can manually select the required blood/component</li>
               <li><BrainCircuit size={18} className="text-primary" /> If unsure, AI analyzes the medical report and recommends the exact requirement</li>
               <li><ShieldAlert size={18} className="text-primary" /> System ensures only verified and accurate requests move forward</li>
             </ul>
             <div className="mt-4 p-3 rounded" style={{background: 'rgba(255, 45, 85, 0.1)', borderLeft: '4px solid var(--primary)', color: 'var(--text-secondary)'}}>
                This hybrid approach (Manual + AI + Verification) ensures maximum accuracy, safety, and efficiency.
             </div>
           </div>
           
           <div className="features-highlight glass-panel">
             <h3 className="mb-4 text-center">Key Features</h3>
             <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                 <CheckCircle size={20} className="text-primary" style={{marginTop: '2px', flexShrink: 0}} />
                 <span><strong>Component-Based Blood Requests</strong></span>
               </li>
               <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                 <CheckCircle size={20} className="text-primary" style={{marginTop: '2px', flexShrink: 0}} />
                 <span><strong>Smart Donor Matching System</strong></span>
               </li>
               <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                 <CheckCircle size={20} className="text-primary" style={{marginTop: '2px', flexShrink: 0}} />
                 <span><strong>AI Voice Assistance & Chatbot Support</strong></span>
               </li>
               <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                 <CheckCircle size={20} className="text-primary" style={{marginTop: '2px', flexShrink: 0}} />
                 <span><strong>Real-Time Donor Availability Tracking</strong></span>
               </li>
               <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                 <CheckCircle size={20} className="text-primary" style={{marginTop: '2px', flexShrink: 0}} />
                 <span><strong>Secure Medical Verification for All Requests</strong></span>
               </li>
               <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                 <CheckCircle size={20} className="text-primary" style={{marginTop: '2px', flexShrink: 0}} />
                 <span><strong>Donor Health Tracker</strong> (tracks last donation date, shows next safe donation time, and provides health tips)</span>
               </li>
             </ul>
           </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="team-section container animate-fade-in delay-400">
        <h2 className="section-title text-center">Our <span className="text-gradient">Team</span></h2>
        
        <div className="team-grid">
          
          <div className="team-card glass-panel bounce-hover">
             <div className="team-avatar">
               <span className="avatar-initials">KM</span>
             </div>
             <h3>Krishna Mehndiratta</h3>
             <p className="team-role">Idea & Concept Creator</p>
          </div>

          <div className="team-card glass-panel bounce-hover">
             <div className="team-avatar">
               <span className="avatar-initials">KS</span>
             </div>
             <h3>Krishna Singh</h3>
             <p className="team-role text-primary">Backend Developer <br/><small>(UI Integration)</small></p>
          </div>

          <div className="team-card glass-panel bounce-hover">
             <div className="team-avatar">
               <span className="avatar-initials">KJ</span>
             </div>
             <h3>Kanishk Jaiswal</h3>
             <p className="team-role text-secondary">Frontend Developer</p>
          </div>

        </div>
      </section>

      {/* Our Mission */}
      <section className="mission-section container" style={{marginTop: '4rem'}}>
         <div className="mission-card glass-panel animate-fade-in delay-500">
           <h2><Target size={28} className="text-primary inline mr-2" /> Our Mission</h2>
           <p>To build a fast, secure, and intelligent system that ensures every blood request is fulfilled with accuracy, trust, and efficiency.</p>
         </div>
      </section>

    </div>
  );
};

export default About;
