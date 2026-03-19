import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, Droplet, ArrowRight, ShieldCheck } from 'lucide-react';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    bloodGroup: ''
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate authentication logic
    setTimeout(() => {
      // Save mock user state
      const userName = isLogin ? 'Verified Donor' : (formData.name || 'New Hero');
      localStorage.setItem('user', JSON.stringify({ name: userName }));
      
      // Notify other components (Navbar) of login
      window.dispatchEvent(new Event('authChange'));

      // Redirect to home page
      navigate('/');
    }, 1000);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="auth-container">
      <div className="auth-background-effects">
         <div className="auth-glow auth-glow-1"></div>
         <div className="auth-glow auth-glow-2"></div>
      </div>

      <div className="auth-card-wrapper animate-zoom-in">
        <div className={`auth-card glass-panel ${isLogin ? 'is-login' : 'is-register'}`}>
          <div className="auth-header text-center">
            <div className="auth-icon-container mx-auto mb-4">
               <ShieldCheck size={36} className="text-primary animate-pulse" />
            </div>
            <h2>{isLogin ? 'Welcome Back' : 'Join LifeDrop'}</h2>
            <p className="text-muted">
              {isLogin 
                ? 'Sign in to access your donor dashboard and save lives.' 
                : 'Create an account to become a hero in your community.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            
            {/* Show extra fields only on Register */}
            <div className={`register-fields ${isLogin ? 'hidden' : 'visible'}`}>
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <div className="input-with-icon">
                  <User size={18} className="input-icon" />
                  <input 
                    type="text" 
                    name="name"
                    className="input-field icon-padding" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required={!isLogin}
                  />
                </div>
              </div>

              <div className="form-row" style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1rem'}}>
                <div className="input-group">
                  <label className="input-label">Blood Group</label>
                  <div className="input-with-icon">
                    <Droplet size={18} className="input-icon" />
                    <select 
                      name="bloodGroup" 
                      className="input-field icon-padding"
                      value={formData.bloodGroup}
                      onChange={handleChange}
                      required={!isLogin}
                    >
                      <option value="" disabled>Select</option>
                      {bloodGroups.map(group => (
                        <option key={group} value={group}>{group}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">Phone</label>
                  <div className="input-with-icon">
                    <Phone size={18} className="input-icon" />
                    <input 
                      type="tel" 
                      name="phone"
                      className="input-field icon-padding" 
                      placeholder="+1 234..."
                      value={formData.phone}
                      onChange={handleChange}
                      required={!isLogin}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Email & Password (Always Visible) */}
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input 
                  type="email" 
                  name="email"
                  className="input-field icon-padding" 
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="input-group">
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <label className="input-label">Password</label>
                {isLogin && <span className="forgot-password">Forgot Password?</span>}
              </div>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input 
                  type="password" 
                  name="password"
                  className="input-field icon-padding" 
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary submit-btn mt-4 w-100" style={{display: 'flex', justifyContent: 'center', gap: '0.5rem', width: '100%'}}>
              {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
            </button>
          </form>

          <div className="auth-footer text-center mt-4">
            <p className="text-muted">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button type="button" className="text-primary btn-link ml-2" onClick={toggleMode} style={{background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold'}}>
                {isLogin ? "Sign Up now" : "Sign In instead"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
