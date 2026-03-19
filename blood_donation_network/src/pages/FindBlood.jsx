import React, { useState } from 'react';
import { Search, MapPin, Phone, User, Droplets, Filter } from 'lucide-react';
import MapComponent from '../components/MapComponent';
import './FindBlood.css';

const MOCK_DONORS = [
  { id: 1, name: 'Sarah Jenkins', group: 'O-', location: 'Downtown Medical Center', distance: '1.2 miles', phone: '+1 (555) 019-2834', type: 'Donor', lat: 28.61, lng: 77.23 },
  { id: 2, name: 'Michael Chen', group: 'A+', location: 'Westside Clinic', distance: '2.5 miles', phone: '+1 (555) 827-1029', type: 'Donor', lat: 28.62, lng: 77.21 },
  { id: 3, name: 'City Blood Bank', group: 'Multiple', location: '100 Health Way', distance: '3.0 miles', phone: '+1 (555) 992-8833', type: 'Blood Bank', lat: 28.60, lng: 77.25 },
  { id: 4, name: 'Emma Watson', group: 'B-', location: 'North District', distance: '4.1 miles', phone: '+1 (555) 762-9912', type: 'Donor', lat: 28.65, lng: 77.23 },
  { id: 5, name: 'Metro General Hospital', group: 'Multiple', location: 'Center Square', distance: '0.8 miles', phone: '+1 (555) 112-4455', type: 'Hospital', lat: 28.615, lng: 77.225 },
];

const FindBlood = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [mapCenter, setMapCenter] = useState([28.61, 77.23]);

  const handleUseLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error("Error getting location: ", error);
          alert("Could not get your location. Please enable location permissions.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };
  
  const bloodGroups = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const filteredResults = MOCK_DONORS.filter(donor => {
    const matchesSearch = donor.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          donor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = selectedGroup === 'All' || donor.group === selectedGroup || donor.group === 'Multiple';
    return matchesSearch && matchesGroup;
  });

  return (
    <div className="find-container">
      <div className="container">
        <div className="page-header animate-fade-in">
          <h1>Find <span className="text-gradient">Blood Donors</span> & Banks</h1>
          <p>Locate nearby donors, blood banks, and hospitals with available stock in real-time.</p>
        </div>

        <div className="search-section glass-panel animate-fade-in delay-100">
          <div className="search-bar">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                placeholder="Search by location, hospital, or name..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-wrapper">
              <Filter className="filter-icon" size={20} />
              <select 
                className="filter-select"
                value={selectedGroup}
                onChange={(e) => setSelectedGroup(e.target.value)}
              >
                {bloodGroups.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </div>
            
            <button className="btn btn-outline" onClick={handleUseLocation} title="Use My Location" style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={20} />
            </button>
            <button className="btn btn-primary search-btn">Search</button>
          </div>
        </div>

        <div className="results-layout delay-200 animate-fade-in">
          <div className="results-list">
            <h3 className="results-count">{filteredResults.length} Results Found</h3>
            
            <div className="donor-cards">
              {filteredResults.map(donor => (
                <div key={donor.id} className="donor-card glass-panel bounce-hover">
                  <div className="donor-card-header">
                    <div className="donor-info">
                      <div className={`donor-avatar ${donor.type === 'Donor' ? 'donor' : 'facility'}`}>
                        {donor.type === 'Donor' ? <User size={24} /> : <Droplets size={24} />}
                      </div>
                      <div>
                        <h4>{donor.name}</h4>
                        <span className="donor-type">{donor.type}</span>
                      </div>
                    </div>
                    <div className="blood-group-badge">
                      {donor.group}
                    </div>
                  </div>
                  
                  <div className="donor-details">
                    <div className="detail-item">
                      <MapPin size={16} />
                      <span>{donor.location} ({donor.distance})</span>
                    </div>
                  </div>
                  
                  <div className="donor-actions">
                    <button className="btn btn-outline btn-full">
                      <Phone size={16} /> Contact
                    </button>
                    <button className="btn btn-primary btn-full">
                      Request
                    </button>
                  </div>
                </div>
              ))}
              
              {filteredResults.length === 0 && (
                <div className="no-results glass-panel">
                  <Droplets size={48} className="text-muted mb-2" />
                  <h3>No results found</h3>
                  <p>Try adjusting your search criteria or location.</p>
                </div>
              )}
            </div>
          </div>

          <div className="map-container glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
            <MapComponent 
              center={mapCenter}
              markers={filteredResults.map(r => ({ lat: r.lat, lng: r.lng, title: r.name }))} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindBlood;
