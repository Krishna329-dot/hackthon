import React from 'react';
import { ArrowRight, Activity, Droplets, MapPin, Search, Mic, Box, Star, Shield, Trophy, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Chatbot from '../components/Chatbot';
import VoiceAssistant from '../components/VoiceAssistant';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container hero-content">
          <div className="hero-text-area animate-fade-in">
            <div className="badge">
              <span className="live-indicator"></span>
              Live Emergency Responses
            </div>
            <h1>
              Give the Gift of <span className="text-gradient">Life</span> Today
            </h1>
            <p className="hero-subtitle">
              Join the largest digital blood donation network. Finding donors during medical emergencies has never been this swift.
            </p>
            
            <div className="hero-actions">
              <Link to="/donate" className="btn btn-primary btn-lg">
                Become a Donor <ArrowRight size={20} />
              </Link>
              <Link to="/find" className="btn btn-outline btn-lg">
                <Search size={20} /> Find Blood Now
              </Link>
              <a 
                href="https://agent-lva3mi.livekit.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline btn-lg ai-sandbox-btn"
              >
                <Box size={20} /> LiveKit Sandbox
              </a>
            </div>

            <div className="stats-container delay-200 animate-fade-in">
              <div className="stat-card glass-panel">
                <h3>5k+</h3>
                <p>Donors Registered</p>
              </div>
              <div className="stat-card glass-panel">
                <h3>1.2k</h3>
                <p>Lives Saved</p>
              </div>
              <div className="stat-card glass-panel">
                <h3>50+</h3>
                <p>Partner Hospitals</p>
              </div>
            </div>
          </div>
          
          <div className="hero-visual animate-fade-in delay-300">
             <div className="visual-circle">
               <Droplets size={80} className="floating-icon main-drop" />
               <Activity size={40} className="floating-icon pulse delay-100" style={{top: '10%', right: '20%'}} />
               <HeartRate />
             </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="features-section container">
        <h2 className="section-title">How It Works</h2>
        <div className="features-grid">
           <div className="feature-card glass-panel bounce-hover">
             <div className="feature-icon icon-red">
               <Droplets size={32} />
             </div>
             <h3>Register Easily</h3>
             <p>Sign up securely with your blood group and location details.</p>
           </div>
           
           <div className="feature-card glass-panel bounce-hover">
             <div className="feature-icon icon-blue">
               <MapPin size={32} />
             </div>
             <h3>Locate Nearby</h3>
             <p>Use our advanced GPS locator to find the closest certified blood banks.</p>
           </div>
           
           <div className="feature-card glass-panel bounce-hover">
             <div className="feature-icon icon-green">
               <Activity size={32} />
             </div>
             <h3>Emergency Alerts</h3>
             <p>Receive real-time notifications for critical blood needs in your area.</p>
           </div>
        </div>
      </section>

      {/* Rewards Section */}
      <section className="rewards-section container">
        <div className="rewards-header animate-fade-in delay-100">
           <h2 className="section-title" style={{marginBottom: '1rem'}}>Donor <span className="text-gradient">Rewards</span> Program</h2>
           <p className="rewards-subtitle">Earn points, unlock achievements, and climb the ranks with every lifesaving donation you make.</p>
        </div>

        {/* User Dashboard Container (Impact + Health) */}
        <div className="donor-dashboard-wrapper animate-fade-in delay-200">
           
           <div className="donor-impact-card glass-panel">
             <div className="impact-profile">
               <div className="impact-avatar">SJ</div>
               <div className="impact-info">
                 <h3>Welcome back, Sarah</h3>
                 <p className="text-primary" style={{fontWeight: 'bold'}}>Silver Guardian</p>
               </div>
             </div>
             
             <div className="impact-stats">
               <div className="impact-stat-item">
                 <span className="stat-label">Total Points</span>
                 <span className="stat-value">750</span>
               </div>
               <div className="impact-stat-divider"></div>
               <div className="impact-stat-item">
                 <span className="stat-label">Donations</span>
                 <span className="stat-value">5</span>
               </div>
               <div className="impact-stat-divider"></div>
               <div className="impact-stat-item highlight-stat">
                 <span className="stat-label"><Heart size={16} fill="currentColor" /> Lives Saved</span>
                 <span className="stat-value text-gradient" style={{fontSize: '2rem'}}>15</span>
               </div>
             </div>
           </div>

           {/* Health Tracker Card */}
           <div className="health-tracker-card glass-panel">
             <div className="health-header">
               <h3><Activity size={20} className="text-primary" /> Health & Safety Tracker</h3>
               <div className="status-badge safe">Safe to Donate</div>
             </div>
             
             <div className="health-timeline">
                <div className="timeline-item">
                   <span className="tl-label">Last Donation</span>
                   <span className="tl-date">12 Jan 2026</span>
                </div>
                <div className="timeline-divider">
                   <div className="tl-progress-bar"><div className="tl-progress-fill" style={{width: '100%'}}></div></div>
                   <span className="tl-days-passed">90+ days passed</span>
                </div>
                <div className="timeline-item tl-next">
                   <span className="tl-label text-primary">Next Safe Date</span>
                   <span className="tl-date">Available Now</span>
                </div>
             </div>

             <div className="health-tips">
               <h4><Shield size={16} className="text-secondary" /> Smart Prep Tips</h4>
               <ul>
                 <li>Drink 500ml of water before arriving to ensure optimal hydration.</li>
                 <li>Eat an iron-rich meal (spinach, beans, or red meat).</li>
                 <li>Avoid caffeine and heavy exercises for 2 hours prior to your scheduled slot.</li>
               </ul>
             </div>
           </div>
        </div>
        
        <div className="rewards-grid">
           {/* Tier Card 1 */}
           <div className="reward-tier-card glass-panel bounce-hover">
             <div className="tier-icon bronze">
               <Shield size={32} />
             </div>
             <h3>Bronze Lifesaver</h3>
             <ul className="tier-benefits">
                <li><Star size={14} className="text-primary"/> 100 Points per Donation</li>
                <li><Star size={14} className="text-primary"/> Digital Certificate</li>
             </ul>
             <div className="points-req">0 - 499 pts</div>
           </div>

           {/* Tier Card 2 */}
           <div className="reward-tier-card glass-panel bounce-hover featured-tier">
             <div className="tier-badge">Most Popular</div>
             <div className="tier-icon silver">
               <Star size={36} fill="currentColor" />
             </div>
             <h3>Silver Guardian</h3>
             <ul className="tier-benefits">
                <li><Star size={14} className="text-primary"/> 150 Points per Donation</li>
                <li><Star size={14} className="text-primary"/> Priority Health Screening</li>
                <li><Star size={14} className="text-primary"/> Free Blood Tests</li>
             </ul>
             <div className="points-req">500 - 1499 pts</div>
           </div>

           {/* Tier Card 3 */}
           <div className="reward-tier-card glass-panel bounce-hover">
             <div className="tier-icon gold">
               <Trophy size={32} />
             </div>
             <h3>Gold Hero</h3>
             <ul className="tier-benefits">
                <li><Star size={14} className="text-primary"/> 200 Points per Donation</li>
                <li><Star size={14} className="text-primary"/> Exclusive Donor Events</li>
                <li><Star size={14} className="text-primary"/> Family Coverage Plan</li>
             </ul>
             <div className="points-req">1500+ pts</div>
           </div>
        </div>
      </section>

      {/* Floating Interfaces (Now managed globally in App.jsx) */}
    </div>
  );
};

const HeartRate = () => (
  <svg className="heart-rate-svg" viewBox="0 0 100 30" preserveAspectRatio="none">
    <path 
      d="M 0,15 L 20,15 L 25,5 L 35,25 L 45,0 L 55,30 L 65,15 L 100,15" 
      fill="none" 
      stroke="var(--primary)" 
      strokeWidth="2" 
      strokeLinejoin="round"
      className="heart-rate-path"
    />
  </svg>
)

export default Home;
