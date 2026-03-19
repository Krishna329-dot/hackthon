import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Donate from './pages/Donate';
import FindBlood from './pages/FindBlood';
import Dashboard from './pages/Dashboard';
import MapView from './pages/MapView';
import PostRequest from './pages/PostRequest';
import Admin from './pages/Admin';
import About from './pages/About';
import GlobalAlert from './components/GlobalAlert';
import VoiceAssistant from './components/VoiceAssistant';
import Chatbot from './components/Chatbot';
import DonorEligibility from './components/DonorEligibility';
import Camps from './pages/Camps';
import Auth from './pages/Auth';

function App() {
  return (
    <Router>
      <div className="app-container">
        <GlobalAlert />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/find" element={<FindBlood />} />
            <Route path="/request" element={<PostRequest />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/about" element={<About />} />
            <Route path="/eligibility" element={<DonorEligibility />} />
            <Route path="/camps" element={<Camps />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/login" element={<Auth />} />
          </Routes>
        </main>
        <Chatbot />
        <VoiceAssistant />
      </div>
    </Router>
  );
}

export default App;
