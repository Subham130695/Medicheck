import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AdvancedFeatures: React.FC = () => {
  // State management
  const [symptomInput, setSymptomInput] = useState('');
  const [extractedSymptoms, setExtractedSymptoms] = useState<string[]>([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFeedback, setSelectedFeedback] = useState<string | null>(null);
  const [feedbackComments, setFeedbackComments] = useState('');
  const [logoError, setLogoError] = useState(false);

  // Sample analysis history data
  const [analysisHistory] = useState([
    {
      id: 1,
      date: '2024-01-15',
      symptoms: 'Fever, headache, body aches, fatigue',
      condition: 'Viral Infection',
      risk: 'low',
      confidence: 85
    },
    {
      id: 2,
      date: '2024-01-10',
      symptoms: 'Chest pain, shortness of breath, dizziness',
      condition: 'Cardiac Event',
      risk: 'high',
      confidence: 92
    },
    {
      id: 3,
      date: '2024-01-05',
      symptoms: 'Persistent cough, throat irritation',
      condition: 'Upper Respiratory Infection',
      risk: 'medium',
      confidence: 78
    }
  ]);

  // Generate session ID
  const sessionId = 'a7823c7b-69a7-4983-832e-8489293936c3';

  // Extract symptoms from text
  const extractSymptomsFromText = (text: string): string[] => {
    const commonSymptoms = [
      'fever', 'headache', 'fatigue', 'cough', 'sore throat', 'body aches',
      'chest pain', 'shortness of breath', 'dizziness', 'nausea', 'vomiting',
      'diarrhea', 'abdominal pain', 'back pain', 'joint pain', 'muscle pain',
      'rash', 'itching', 'swelling', 'bleeding', 'bruising', 'numbness',
      'tingling', 'weakness', 'confusion', 'memory loss', 'anxiety', 'depression'
    ];

    const foundSymptoms = commonSymptoms.filter(symptom =>
      text.toLowerCase().includes(symptom)
    );

    return foundSymptoms.slice(0, 5); // Limit to 5 symptoms
  };

  // Handle symptom input
  const handleSymptomInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setSymptomInput(text);

    if (text.length > 10) {
      setIsExtracting(true);
      setTimeout(() => {
        const symptoms = extractSymptomsFromText(text);
        setExtractedSymptoms(symptoms);
        setIsExtracting(false);
      }, 500);
    } else {
      setExtractedSymptoms([]);
      setIsExtracting(false);
    }
  };

  // Handle feedback selection
  const handleFeedbackSelect = (value: string) => {
    setSelectedFeedback(value);
  };

  // Handle feedback submission
  const handleFeedbackSubmit = () => {
    console.log('Feedback submitted:', { selectedFeedback, feedbackComments });
    setSelectedFeedback(null);
    setFeedbackComments('');
    alert('Thank you for your feedback!');
  };

  // Export history
  const handleExport = () => {
    alert('Exporting analysis history...');
  };

  // Scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

     return (
     <div className="min-h-screen relative overflow-x-hidden" style={{
      background: 'linear-gradient(135deg, #1e3c72, #2a5298, #3d1c7c, #4a0e4e)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 15s ease infinite'
    }}>
      {/* Header/NavBar */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full flex items-center" style={{ background: '#27447a', boxShadow: '0 2px 8px 0 rgba(0,0,0,0.04)', paddingTop: 24, paddingBottom: 24 }}>
        {/* FORCE GAP AND NO UNDERLINE */}
        <nav className="flex justify-between items-center max-w-7xl mx-auto w-full" style={{ paddingLeft: 32, paddingRight: 64 }}>
          <div className="flex items-center space-x-5 h-full">
            <span className="inline-flex items-center justify-center align-middle" style={{ background: '#4ba3fa', borderRadius: 20, width: 56, height: 56, minWidth: 56, minHeight: 56 }}>
              {!logoError ? (
                <img
                  src="/logo192.png"
                  alt="MediCheck Logo"
                  className="w-10 h-10 object-contain"
                  onError={() => setLogoError(true)}
                  style={{ display: 'block' }}
                />
              ) : (
                <span style={{ fontSize: 32 }}>🏥</span>
              )}
            </span>
            {/* FORCE HEADER BOLD */}
            <span
              className="force-header-bold"
              style={{
                background: 'linear-gradient(135deg, #38bdf8, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
                fontWeight: 700,
                fontSize: '1.7rem',
                letterSpacing: '1px',
                textShadow:
                  '0 0 12px rgba(56, 189, 248, 0.4), 0 0 18px rgba(139, 92, 246, 0.3)'
              }}
            >
              MediCheck
            </span>
          </div>
          <ul className="force-gap flex items-center h-full" style={{ listStyle: 'none', margin: 0 }}>
            {[
              { name: 'Home', href: '/' },
              { name: 'Advance', href: '/advanced' },
              { name: 'About', href: '/about' },
              { name: 'Contact', href: '/contact' },
            ].map(link => (
              <li key={link.name} className="h-full flex items-center">
                <Link
                  to={link.href}
                  className="force-no-underline force-white-link text-lg px-1 h-full flex items-center hover:text-[#64b5f6] transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto p-8" style={{ margin: '0 auto', padding: '6rem 2rem 4rem 2rem' }}>
                                     {/* Page header */}
                    <div className="text-center mb-12" style={{ marginLeft: '2rem', marginBottom: '4rem' }}>
                        <h1 className="text-5xl font-bold mb-2" style={{
                            background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            fontWeight: '700',
                            textShadow: '0 0 15px rgba(255, 255, 255, 0.3)',
                            fontSize: '3.5rem',
                            lineHeight: '1.2'
                        }}>
                            Advanced Features
                        </h1>
                        <p className="text-xl text-blue-200 mb-3">Experience cutting-edge medical AI technology</p>
                        <div className="flex gap-2 justify-center">
                          <button 
                            className="nav-tab"
                            onClick={() => scrollToSection('symptom-section')}
                          >
                            📋 Symptom Input
                          </button>
                          <button 
                            className="nav-tab"
                            onClick={() => scrollToSection('extractor-section')}
                          >
                            🔍 Extractor
                          </button>
                          <button 
                            className="nav-tab"
                            onClick={() => scrollToSection('history-section')}
                          >
                            📊 History
                          </button>
                          <button 
                            className="nav-tab"
                            onClick={() => scrollToSection('feedback-section')}
                          >
                            💬 Feedback
                          </button>
                        </div>
                    </div>

                 {/* Session info */}
         <div className="feature-card mb-8" style={{ marginBottom: '3rem' }}>
          <div className="card-header">
            <div className="card-icon" style={{ background: 'linear-gradient(135deg, #4caf50, #388e3c)' }}>🔗</div>
            <h2 className="card-title">Session Management</h2>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <div className="text-blue-300 font-mono text-sm">
                Session ID: {sessionId}
              </div>
            </div>
            <div className="flex items-center gap-2 text-green-400 font-semibold">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Active Session
            </div>
          </div>
        </div>

                          {/* Features grid */}
          <div id="symptom-section" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8" style={{ marginBottom: '3rem', gap: '4rem' }}>
           {/* Symptom Input & Extractor */}
           <div id="extractor-section" className="feature-card">
            <div className="card-header">
              <div className="card-icon">📝</div>
              <h2 className="card-title">Symptom Input & Extractor</h2>
            </div>
            
            <div className="symptom-input">
              <div className="input-group">
                <label className="input-label">Describe your symptoms...</label>
                <textarea 
                  className="symptom-textarea" 
                  value={symptomInput}
                  onChange={handleSymptomInput}
                  placeholder="Describe your symptoms in detail (e.g., fever, headache, fatigue, chest pain, etc.)"
                  maxLength={1000}
                />
              </div>
              
              <button className="extract-btn">
                <span>🔍</span> Extract Symptoms
              </button>
            </div>

            {isExtracting && (
              <div className="extraction-status">
                <span>✅</span>
                <span>Real-time Symptom Extraction</span>
              </div>
            )}

            <div className="extraction-results">
              {extractedSymptoms.length > 0 ? (
                <div>
                  {extractedSymptoms.map((symptom, index) => (
                    <span key={index} className="symptom-tag">{symptom}</span>
                  ))}
                </div>
              ) : (
                <div className="no-symptoms">No symptoms recognized yet.</div>
              )}
            </div>

            {extractedSymptoms.length > 0 && (
              <button className="analyze-btn">
                <span>🔬</span> Analyze Symptoms
              </button>
            )}
          </div>

          {/* Analysis History */}
          <div id="history-section" className="feature-card">
            <div className="card-header">
              <div className="card-icon" style={{ background: 'linear-gradient(135deg, #26c6da, #00acc1)' }}>📊</div>
              <h2 className="card-title">Analysis History</h2>
            </div>

            <div className="history-controls">
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search symptoms or conditions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="export-btn" onClick={handleExport}>
                <span>📤</span> Export
              </button>
            </div>

            <div className="history-table">
              <div className="table-header">
                <div>Select</div>
                <div>Date</div>
                <div>Symptoms</div>
                <div>Top Condition</div>
                <div>Risk</div>
                <div>Confidence</div>
              </div>
              
              <div className="table-body">
                {analysisHistory.length > 0 ? (
                  analysisHistory.map((item) => (
                    <div key={item.id} className="table-row">
                      <div><input type="checkbox" className="checkbox" /></div>
                      <div className="date-cell">{item.date}</div>
                      <div className="symptoms-cell">{item.symptoms}</div>
                      <div className="condition-cell">{item.condition}</div>
                      <div className={`risk-badge risk-${item.risk}`}>{item.risk}</div>
                      <div>
                        <div className="confidence-bar">
                          <div 
                            className="confidence-fill" 
                            style={{ width: `${item.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">📋</div>
                    <div>No analysis history available yet.</div>
                    <div className="text-sm opacity-70 mt-2">
                      Start by describing your symptoms above.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

                 {/* Feedback Form */}
         <div id="feedback-section" className="feature-card full-width-card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <div className="card-icon" style={{ background: 'linear-gradient(135deg, #ab47bc, #8e24aa)' }}>💬</div>
            <h2 className="card-title">Feedback Form</h2>
          </div>

          <div className="feedback-section">
            <div className="feedback-question">Was this analysis useful?</div>
            <div className="feedback-options">
              <button 
                className={`feedback-option ${selectedFeedback === 'yes' ? 'selected' : ''}`}
                onClick={() => handleFeedbackSelect('yes')}
              >
                👍 Yes
              </button>
              <button 
                className={`feedback-option ${selectedFeedback === 'no' ? 'selected' : ''}`}
                onClick={() => handleFeedbackSelect('no')}
              >
                👎 No
              </button>
            </div>

            <div className="input-group">
              <label className="input-label">Comments or suggestions (optional)</label>
              <textarea 
                className="feedback-textarea" 
                value={feedbackComments}
                onChange={(e) => setFeedbackComments(e.target.value)}
                placeholder="How can we improve MediCheck?"
              />
            </div>

            <button className="submit-feedback-btn" onClick={handleFeedbackSubmit}>
              <span>📨</span> Submit Feedback
            </button>
          </div>
        </div>
      </main>

      <style>{`
        .nav-tab {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 10px;
          padding: 0.7rem 1.5rem;
          color: #ffffff;
          font-weight: 500;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-tab:hover {
          background: rgba(33, 150, 243, 0.2);
          border-color: #2196f3;
          transform: translateY(-2px);
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 2rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #2196f3, #21cbf3, #2196f3);
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 200% 0; }
          50% { background-position: -200% 0; }
        }

        .feature-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .card-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          background: linear-gradient(135deg, #4fc3f7, #29b6f6);
        }

        .card-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #ffffff;
        }

        .input-group {
          margin-bottom: 1.5rem;
        }

        .input-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #e3f2fd;
        }

        .symptom-textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 1rem;
          color: #ffffff;
          font-size: 1rem;
          min-height: 120px;
          resize: vertical;
          transition: all 0.3s ease;
          max-width: 98%;
          margin: 1rem auto 1.5rem auto;
        }

        .symptom-textarea:focus {
          outline: none;
          border-color: #2196f3;
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.1);
        }

        .symptom-textarea::placeholder {
          color: #90caf9;
        }

        .extract-btn {
          background: linear-gradient(135deg, #2196f3, #1976d2);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .extract-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(33, 150, 243, 0.3);
        }

        .extraction-status {
          background: rgba(76, 175, 80, 0.1);
          border: 1px solid rgba(76, 175, 80, 0.3);
          border-radius: 10px;
          padding: 1rem;
          margin: 1rem 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .extraction-results {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 10px;
          padding: 1.5rem;
          margin-top: 1rem;
          min-height: 100px;
          border: 2px dashed rgba(255, 255, 255, 0.2);
        }

        .no-symptoms {
          color: #90caf9;
          font-style: italic;
          text-align: center;
          padding: 2rem;
        }

        .symptom-tag {
          display: inline-block;
          background: linear-gradient(135deg, #4fc3f7, #29b6f6);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.9rem;
          margin: 0.25rem;
          font-weight: 500;
        }

        .analyze-btn {
          background: linear-gradient(135deg, #ff9800, #f57c00);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 1rem;
          width: 100%;
        }

        .analyze-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(255, 152, 0, 0.3);
        }

        .history-controls {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          align-items: center;
        }

        .search-input {
          flex: 1;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 10px;
          padding: 0.75rem 1rem;
          color: #ffffff;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: #2196f3;
          background: rgba(255, 255, 255, 0.15);
        }

        .search-input::placeholder {
          color: #90caf9;
        }

        .export-btn {
          background: rgba(76, 175, 80, 0.2);
          border: 1px solid #4caf50;
          color: #4caf50;
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .export-btn:hover {
          background: rgba(76, 175, 80, 0.3);
          transform: translateY(-2px);
        }

        .history-table {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 15px;
          overflow: hidden;
          margin-bottom: 1rem;
        }

        .table-header {
          background: rgba(33, 150, 243, 0.2);
          padding: 1rem;
          display: grid;
          grid-template-columns: 60px 120px 1fr 200px 100px 120px;
          gap: 1rem;
          font-weight: 600;
          color: #e3f2fd;
        }

        .table-row {
          padding: 1rem;
          display: grid;
          grid-template-columns: 60px 120px 1fr 200px 100px 120px;
          gap: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          transition: background 0.3s ease;
          align-items: center;
        }

        .table-row:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .table-row:last-child {
          border-bottom: none;
        }

        .checkbox {
          width: 18px;
          height: 18px;
          accent-color: #2196f3;
        }

        .date-cell {
          color: #90caf9;
          font-size: 0.9rem;
        }

        .symptoms-cell {
          color: #e3f2fd;
          font-size: 0.9rem;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .condition-cell {
          font-weight: 600;
          color: #fff;
        }

        .risk-badge {
          padding: 0.3rem 0.8rem;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: 600;
          text-align: center;
        }

        .risk-low {
          background: rgba(76, 175, 80, 0.2);
          color: #4caf50;
        }

        .risk-medium {
          background: rgba(255, 152, 0, 0.2);
          color: #ff9800;
        }

        .risk-high {
          background: rgba(244, 67, 54, 0.2);
          color: #f44336;
        }

        .confidence-bar {
          width: 100%;
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .confidence-fill {
          height: 100%;
          background: linear-gradient(90deg, #4caf50, #8bc34a);
          transition: width 0.3s ease;
        }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: #90caf9;
        }

        .empty-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .feedback-section {
          margin-top: 2rem;
        }

        .feedback-question {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: #e3f2fd;
        }

        .feedback-options {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .feedback-option {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .feedback-option:hover,
        .feedback-option.selected {
          background: rgba(76, 175, 80, 0.2);
          border-color: #4caf50;
          color: #4caf50;
        }

        .feedback-textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 1rem;
          color: #ffffff;
          font-size: 1rem;
          min-height: 100px;
          resize: vertical;
          max-width: 98%;
          margin: 0 auto 1rem auto;
        }

        .feedback-textarea:focus {
          outline: none;
          border-color: #2196f3;
          background: rgba(255, 255, 255, 0.15);
        }

        .feedback-textarea::placeholder {
          color: #90caf9;
        }

        .submit-feedback-btn {
          background: linear-gradient(135deg, #4caf50, #388e3c);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .submit-feedback-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(76, 175, 80, 0.3);
        }

        .full-width-card {
          grid-column: 1 / -1;
        }

        @media (max-width: 1024px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
          
          .table-header,
          .table-row {
            grid-template-columns: 50px 100px 1fr 150px 80px 100px;
            font-size: 0.9rem;
          }
        }

        @media (max-width: 768px) {
          .main {
            padding: 1rem;
          }
          
          .page-title {
            font-size: 2rem;
          }
          
          .nav-tabs {
            flex-wrap: wrap;
          }
          
          .nav-tab {
            padding: 0.5rem 1rem;
            font-size: 0.9rem;
          }
          
          .session-info {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
          
          .history-controls {
            flex-direction: column;
          }
          
          .table-header,
          .table-row {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
          
          .table-header > *,
          .table-row > * {
            padding: 0.25rem 0;
          }
        }
      `}</style>
    </div>
  );
};

export default AdvancedFeatures; 