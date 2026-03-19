import React, { useState, useEffect } from 'react';
import { ChevronDown, UploadCloud, CheckCircle, ArrowDown, Mic, MicOff } from 'lucide-react';
import './PostRequest.css';

const PostRequest = () => {
  const [activeTab, setActiveTab] = useState('manual'); // 'manual' | 'upload' | 'voice'
  
  // Phase 1 States
  const [bloodType, setBloodType] = useState('B+');
  const [component, setComponent] = useState('Platelets');
  const [urgency, setUrgency] = useState('Critical');
  const units = '2 units';
  
  const [submitted, setSubmitted] = useState(false);

  // Constants
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  const componentsList = [
    { id: 'Full Blood', desc: 'whole donation' },
    { id: 'Platelets', desc: 'dengue/cancer' },
    { id: 'Plasma', desc: 'burns/liver' },
    { id: 'RBC Only', desc: 'accident' },
    { id: 'Cryoprecipitate', desc: 'haemophilia/clotting' }
  ];
  const urgencies = ['Normal', 'Urgent', 'Critical'];
  const [reportFile, setReportFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  // Voice States
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const reco = new SpeechRecognition();
        reco.continuous = true;
        reco.interimResults = true;
        reco.lang = 'en-IN'; // Default to Indian English, can be changed based on i18n
        
        reco.onresult = (event) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setVoiceText(prev => prev + ' ' + currentTranscript);
        };

        reco.onerror = (event) => {
          console.error('Speech recognition error', event.error);
          setIsListening(false);
        };

        reco.onend = () => {
          setIsListening(false);
        };

        setRecognition(reco);
      }
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
      setIsListening(false);
      
      // Simulate AI parsing the voice text
      if (voiceText.length > 10) {
        setIsAnalyzing(true);
        setTimeout(() => {
          setIsAnalyzing(false);
          setBloodType('O+');
          setComponent('Full Blood');
          setUrgency('Critical');
        }, 1500);
      }
    } else {
      setVoiceText('');
      recognition?.start();
      setIsListening(true);
    }
  };

  const handleAnalyzeReport = (file) => {
    setReportFile(file);
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 20) + 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                setIsAnalyzing(false);
                // Simulate AI filling fields based on report
                setBloodType('O-');
                setComponent('Full Blood');
                setUrgency('Critical');
            }, 600);
        }
        setAnalysisProgress(progress);
    }, 400);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Dispatch the custom global event so the notification popup appears everywhere
    const emergencyEvent = new CustomEvent('emergency-broadcast', {
      detail: {
        bloodGroup: bloodType,
        urgency: urgency,
        hospital: 'Local Hospital' // Mock hospital for Phase 1 UI
      }
    });
    window.dispatchEvent(emergencyEvent);

    setSubmitted(true);
    // Move slightly upwards to see the tracking flow
    setTimeout(() => {
        window.scrollTo({ top: 300, behavior: 'smooth' });
    }, 100);
  };

  if (submitted) {
    return (
      <div className="request-container">
        <div className="container escalation-tracker animate-fade-in">
          
          <div className="phase-title">Phase 2 — Auto Escalation System</div>
          <div className="down-arrow"><ArrowDown size={24} /></div>

          {/* Round 1 */}
          <div className="tracker-node delay-100">
            <div className="node-header">0-5 min — Round 1</div>
            <div className="node-title">All nearby blood banks checked simultaneously for {bloodType} {component}</div>
            <div className="node-boxes">
              <div className="box-green">Blood Bank 1<br/><small>Checking stock</small></div>
              <div className="box-green">Blood Bank 2<br/><small>Checking stock</small></div>
              <div className="box-green">Blood Bank 3<br/><small>Checking stock</small></div>
              <div className="box-orange">5 min<br/><small>all together</small></div>
            </div>
          </div>

          <div className="branch-path delay-200">
             <div className="branch-label success"><ArrowDown size={16}/> Stock found</div>
             <div className="branch-label"><ArrowDown size={16}/> All banks empty / 5 min over</div>
          </div>

          {/* Round 2 */}
          <div className="tracker-node delay-300">
            <div className="node-header" style={{color: '#ef4444'}}>Banks failed → find donor within 5km</div>
            <div className="node-title">5-10 min — Round 2<br/><small>Trust Circle + donors within 5km alerted together</small></div>
            <div className="node-boxes">
              <div className="box-purple">Trust Circle<br/><small>Friends and family</small></div>
              <div className="box-blue">Donors — 5km<br/><small>All ready donors alerted</small></div>
              <div className="box-orange">5 min<br/><small>together</small></div>
            </div>
            
            <div className="donor-view-box mt-4">
              <small>What donor sees on phone — ONLY blood type, NOT component</small>
              <p>"{bloodType} blood needed urgently — 2.3km away — Can you help?"</p>
            </div>
          </div>

          <div className="branch-path delay-400">
             <div className="branch-label success"><ArrowDown size={16}/> Accepted</div>
             <div className="branch-label"><ArrowDown size={16}/> No response / 5 min over</div>
          </div>

          {/* Round 3 */}
          <div className="tracker-node delay-500">
            <div className="node-header" style={{color: '#ef4444'}}>5km failed → expanding range to 15km</div>
            <div className="node-boxes">
              <div className="box-red">All Donors within 15km Alerted<br/><small>Bigger pool — higher chance of response</small></div>
              <div className="box-orange" style={{marginTop: '0.5rem', width: '100%'}}>5 min timer</div>
            </div>
            
            <div className="donor-view-box mt-4">
              <p>"{bloodType} blood needed urgently — 8.7km away — Can you help?"</p>
            </div>
          </div>

          <div className="branch-path delay-600">
             <div className="branch-label success"><ArrowDown size={16}/> Accepted</div>
             <div className="branch-label"><ArrowDown size={16}/> Still no response</div>
          </div>
          
          {/* Final SOS */}
          <div className="tracker-node delay-700 mb-0">
             <div className="node-header" style={{color: '#ef4444'}}>15km failed → city wide SOS</div>
             <div className="node-boxes">
              <div className="box-red" style={{background: '#7f1d1d'}}>
                 <h3 style={{color: 'white', margin: 0}}>City Wide SOS Broadcast</h3>
                 <small style={{color: '#fca5a5'}}>All donors + NGOs + hospital admin + govt authority</small>
              </div>
              <div className="box-orange" style={{marginTop: '0.5rem', width: '100%'}}>No timer limit</div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="request-container">
      <div className="container" style={{maxWidth: '800px', margin: '0 auto'}}>
        
        <div className="request-header animate-fade-in">
          <div className="phase-title">Phase 1 — Smart Emergency Detection</div>
        </div>

        <div className="tabs-container animate-fade-in delay-100">
           <div 
             className={`tab-btn option-a ${activeTab === 'manual' ? 'active' : ''}`}
             onClick={() => setActiveTab('manual')}
           >
             Option A — Manual Form
           </div>
           <div 
             className={`tab-btn option-b ${activeTab === 'upload' ? 'active' : ''}`}
             onClick={() => setActiveTab('upload')}
           >
             Option B — Upload Report
           </div>
           <div 
             className={`tab-btn option-c ${activeTab === 'voice' ? 'active' : ''}`}
             style={{ borderColor: activeTab === 'voice' ? '#10b981' : 'transparent', background: activeTab === 'voice' ? 'rgba(16, 185, 129, 0.1)' : 'transparent', color: activeTab === 'voice' ? '#10b981' : '#94a3b8' }}
             onClick={() => setActiveTab('voice')}
           >
             Option C — Voice Request
           </div>
        </div>

        {activeTab === 'manual' ? (
          <div className="flow-section animate-fade-in" style={{ borderColor: '#3b82f6' }}>
            <div className="section-label">MANUAL FORM ENTRY</div>
            
            <span className="step-label">Step 1 — Blood Type</span>
            <div className="blood-grid">
               {bloodTypes.map(bt => (
                 <button 
                   key={bt} 
                   className={`blood-btn ${bloodType === bt ? 'active' : ''}`}
                   onClick={() => setBloodType(bt)}
                 >{bt}</button>
               ))}
            </div>

            <span className="step-label">Step 2 — Component</span>
            <div className="component-grid">
               {componentsList.map(comp => (
                 <button 
                   key={comp.id} 
                   className={`component-btn ${component === comp.id ? 'active' : ''}`}
                   onClick={() => setComponent(comp.id)}
                 >
                    <span className="comp-title">{comp.id}</span>
                    <span className="comp-desc">{comp.desc}</span>
                 </button>
               ))}
            </div>

            <span className="step-label">Step 3 — Urgency</span>
            <div className="urgency-grid">
               {urgencies.map(u => (
                 <button 
                   key={u} 
                   className={`urg-btn ${u.toLowerCase()} ${urgency === u ? 'active' : ''}`}
                   onClick={() => setUrgency(u)}
                 >{u}</button>
               ))}
            </div>
          </div>
        ) : activeTab === 'upload' ? (
          <div className="flow-section animate-fade-in" style={{ borderColor: '#d97706' }}>
            <div className="section-label">AI fills everything from report</div>
            
            <label className="upload-dropzone mb-4">
               <UploadCloud size={48} className="text-muted mb-2" />
               <div style={{color: 'white', fontWeight: 'bold'}}>Upload Report</div>
               <div style={{color: '#94a3b8', fontSize: '0.85rem'}}>PDF or photo accepted</div>
               <input 
                 type="file" 
                 className="hidden-file-input" 
                 accept=".pdf,image/*" 
                 onChange={(e) => {
                   if(e.target.files[0]) handleAnalyzeReport(e.target.files[0]);
                 }} 
               />
            </label>

            {isAnalyzing && (
              <div className="analysis-progress-container mb-4">
                <div className="text-center mb-2" style={{color: '#f59e0b', fontWeight: 'bold'}}>
                   <Activity size={16} className="inline mr-2 pulse" /> 
                   AI Extracting Data... {analysisProgress}%
                </div>
                <div className="progress-bar-bg" style={{borderColor: '#d97706'}}>
                   <div className="progress-bar-fill" style={{width: `${analysisProgress}%`, background: '#f59e0b'}}></div>
                </div>
              </div>
            )}

            {!isAnalyzing && reportFile && (
              <div className="text-center mb-4" style={{color: '#10b981', fontWeight: 'bold'}}>
                <CheckCircle size={16} className="inline mr-2" /> 
                Extracted from "{reportFile.name}"
              </div>
            )}

            <div style={{textAlign: 'center', marginBottom: '1rem', color: 'white', fontWeight: 'bold'}}>
               Only select blood type<br/>
               <small style={{color: '#94a3b8'}}>AI reads everything else</small>
            </div>
            
            <div className="blood-grid">
               {bloodTypes.map(bt => (
                 <button 
                   key={bt} 
                   className={`blood-btn ${bloodType === bt ? 'active' : ''}`}
                   onClick={() => setBloodType(bt)}
                 >{bt}</button>
               ))}
            </div>

            <div className="ai-detect-box">
               <h4>AI Detects Automatically</h4>
               <p>Component: platelets/RBC/plasma/cryo</p>
               <p>Urgency: normal/urgent/critical</p>
               <p>Diagnosis: dengue/accident/burns</p>
               <p>Units required: 1/2/3 units</p>
               <p style={{marginTop: '1rem', color: '#ddd'}}>Full blood or component — auto detected</p>
               <p style={{color: '#a855f7', fontWeight: 'bold'}}>Zero manual work needed</p>
            </div>
          </div>
        ) : (
          <div className="flow-section animate-fade-in" style={{ borderColor: '#10b981' }}>
            <div className="section-label" style={{ color: '#10b981' }}>VOICE REQUEST (FOR ELDERLY)</div>
            
            <div className="text-center mb-4">
              <p style={{color: '#94a3b8', marginBottom: '1.5rem'}}>
                Simply tap the microphone and speak your request. E.g., "I need O positive blood urgently for my father at Apollo Hospital."
              </p>
              
              <button 
                className={`btn btn-lg ${isListening ? 'btn-outline' : 'btn-primary'} animate-pulse`} 
                style={{ padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem', background: isListening ? '#ef4444' : '#10b981', borderColor: isListening ? '#ef4444' : '#10b981', boxShadow: isListening ? '0 0 20px rgba(239, 68, 68, 0.5)' : 'none' }}
                onClick={toggleListening}
              >
                {isListening ? <MicOff size={48} /> : <Mic size={48} />}
              </button>
              
              <div>
                <strong>{isListening ? 'Listening... Tap to Stop' : 'Tap to Start Speaking'}</strong>
              </div>
            </div>

            <div className="input-group">
               <label className="input-label">Spoken Details</label>
               <textarea 
                 className="input-field" 
                 rows="4" 
                 value={voiceText}
                 onChange={(e) => setVoiceText(e.target.value)}
                 placeholder="Your voice text will appear here..."
                 style={{ minHeight: '120px' }}
               />
            </div>

            {isAnalyzing && (
              <div className="text-center mt-4" style={{color: '#10b981'}}>
                <span className="animate-pulse">AI is extracting details from your speech...</span>
              </div>
            )}
          </div>
        )}

        {/* Both flows lead here */}
        <div className="down-arrow animate-fade-in delay-200"><ChevronDown size={32} /></div>

        <div className="smart-card animate-fade-in delay-300">
           <h3>Smart Emergency Card Created</h3>
           <div className="smart-card-grid">
              <div className="sc-item">
                 <span className="sc-label">Blood Type</span>
                 <span className="sc-val">{bloodType}</span>
              </div>
              <div className="sc-item">
                 <span className="sc-label">Component</span>
                 <span className="sc-val">{component}</span>
              </div>
              <div className="sc-item">
                 <span className="sc-label">Urgency</span>
                 <span className="sc-val">{urgency}</span>
              </div>
              <div className="sc-item">
                 <span className="sc-label">Units</span>
                 <span className="sc-val">{units}</span>
              </div>
           </div>
           <div className="smart-card-footer">
             Phase 2 activates now
           </div>
        </div>

        <div style={{textAlign: 'center', marginTop: '2rem'}}>
           <button className="btn btn-primary btn-lg" onClick={handleSubmit} style={{padding: '1rem 3rem', fontSize: '1.2rem'}}>
             Activate Emergency Response
           </button>
        </div>

      </div>
    </div>
  );
};

export default PostRequest;
