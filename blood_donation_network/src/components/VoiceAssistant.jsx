import React, { useState } from 'react';
import { Mic, X, AlertCircle } from 'lucide-react';
import {
  LiveKitRoom,
  RoomAudioRenderer,
  VoiceAssistantControlBar,
  BarVisualizer,
} from '@livekit/components-react';
import './VoiceAssistant.css';

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [connectionState, setConnectionState] = useState('Offline');
  const [errorMsg, setErrorMsg] = useState('');

  // Dummy credentials for frontend UI demonstration
  const dummyServerUrl = "wss://lara00-akuc7s0z.livekit.cloud";
  const dummyToken = "eyJhbGciOiJIUzI1NiJ9.eyJuYW1lIjoiVmlzaXRvciIsInZpZGVvIjp7InJvb21Kb2luIjp0cnVlLCJyb29tIjoibXktdm9pY2Utcm9vbSJ9LCJpc3MiOiJBUEliRGRpUnp4RDVlOUUiLCJleHAiOjE3NzM4MzM2NDYsIm5iZiI6MCwic3ViIjoiZnJvbnRlbmRfdXNlcl84NzgifQ.O1AyadJ21jcXYmUfutS7MmYygTjEOuzsNGg-GW3shtM";

  const toggleAssistant = () => {
    setIsOpen(!isOpen);
    // If closing, disconnect
    if (isOpen) {
      setConnectionState('Offline');
      setErrorMsg('');
    }
  };

  const handleConnect = () => {
    // We now have a real token generated from the backend credentials
    setConnectionState('Connecting...');
    setErrorMsg('');
  };

  return (
    <div className={`voice-assistant-container ${isOpen ? 'open' : ''}`}>
      
      {/* Expanded Voice UI */}
      {isOpen && (
        <div className="voice-window glass-panel animate-fade-in">
          <div className="voice-header">
            <div className="voice-title">
              <Mic size={24} className="text-secondary" />
              <div>
                <h4>LiveKit Voice AI</h4>
                <span className={connectionState !== 'Offline' ? "status-connecting" : "status-offline"}>
                    {connectionState}
                </span>
              </div>
            </div>
            <button className="close-btn" onClick={toggleAssistant}>
              <X size={20} />
            </button>
          </div>

          <div className="voice-body">
             {connectionState === 'Offline' ? (
                <div className="connect-prompt">
                   <p>Click below to connect to the Voice Assistant.</p>
                   <button className="btn btn-primary" onClick={handleConnect}>
                       Connect Audio
                   </button>
                   {errorMsg && <p className="text-secondary mt-2 text-sm">{errorMsg}</p>}
                </div>
             ) : (
                <div className="livekit-provider-wrapper">
                  {/* Provide the dummy URL to LiveKitRoom to mount the UI */}
                  <LiveKitRoom
                    serverUrl={dummyServerUrl}
                    token={dummyToken}
                    connect={connectionState !== 'Offline'}
                    audio={true}
                    video={false}
                    onConnected={() => setConnectionState('Connected (Awaiting Agent)')}
                    onDisconnected={() => {
                        setConnectionState('Offline');
                        setErrorMsg('Disconnected from room. Your backend must be running.');
                    }}
                    onError={(e) => {
                        setConnectionState('Offline');
                        setErrorMsg('Connection Error: ' + e.message);
                    }}
                  >
                     <div className="visualizer-container">
                         <BarVisualizer state="speaking" barCount={5} className="app-visualizer" />
                     </div>
                     <VoiceAssistantControlBar controls={{ leave: false }} />
                     <RoomAudioRenderer />
                  </LiveKitRoom>
                  
                  {errorMsg && (
                      <div className="error-toast animate-fade-in delay-200">
                          <AlertCircle size={16}/>
                          <span>{errorMsg}</span>
                      </div>
                  )}
                </div>
             )}
          </div>
        </div>
      )}

      {/* Floating Action Button (Bottom Left) */}
      <button 
        className={`floating-voice-btn hover-pulse ${isOpen ? 'hidden' : ''}`}
        onClick={toggleAssistant}
        title="Voice Assistant"
      >
        <Mic size={28} />
      </button>

    </div>
  );
};

export default VoiceAssistant;
