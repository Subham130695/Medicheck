import React from 'react';
import { Link } from 'react-router-dom';
import DoctorRecommendations from '../components/DoctorRecommendations';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Advance', href: '/advanced' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const features = [
  {
    icon: <span className="flex items-center justify-center mx-auto" style={{ background: '#38bdf8', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>❤️</span>,
    title: 'Clinical Excellence',
    desc: 'Our AI algorithms are trained on millions of clinical cases and validated by medical professionals to ensure accurate, reliable assessments.',
    items: [
      'FDA registered',
      'Clinical validation',
      'Expert oversight',
    ],
  },
  {
    icon: <span className="flex items-center justify-center mx-auto" style={{ background: '#06b6d4', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>🔒</span>,
    title: 'Enterprise Security',
    desc: 'Bank-level encryption, HIPAA compliance, and SOC 2 Type II certification ensure your health data is protected at the highest standards.',
    items: [
      '256-bit AES encryption',
      'HIPAA compliant',
      'SOC 2 certified',
    ],
  },
  {
    icon: <span className="flex items-center justify-center mx-auto" style={{ background: '#a21caf', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>👥</span>,
    title: 'User-Centered Design',
    desc: 'Intuitive interface designed for users of all technical levels, with accessibility features and multilingual support.',
    items: [
      'Accessibility compliant',
      'Multilingual support',
      'Mobile optimized',
    ],
  },
  {
    icon: <span className="flex items-center justify-center mx-auto" style={{ background: '#f43f5e', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s', transform: 'rotate(-12deg)' }}>💖</span>,
    title: 'Medical Ethics',
    desc: 'Committed to medical ethics, transparency, and responsible AI development with ongoing clinical validation.',
    items: [
      'Ethical AI',
      'Transparency',
      'Continuous validation',
    ],
  },
];

const Home: React.FC = () => {
  // Helper for logo fallback
  const [logoError, setLogoError] = React.useState(false);

  // Form state and handlers
  const [symptoms, setSymptoms] = React.useState("");
  const [age, setAge] = React.useState("");
  const [gender, setGender] = React.useState("");
  const [medicalHistory, setMedicalHistory] = React.useState("");
  const [analysisResult, setAnalysisResult] = React.useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [showDoctorRecommendations, setShowDoctorRecommendations] = React.useState(false);

  const handleSymptomsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => setSymptoms(e.target.value);
  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => setAge(e.target.value);
  const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => setGender(e.target.value);
  const handleMedicalHistoryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => setMedicalHistory(e.target.value);

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!symptoms.trim()) {
      alert('Please describe your symptoms to continue.');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const response = await fetch('http://localhost:3001/api/analyze-symptoms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          symptoms: symptoms.trim(),
          age: age ? parseInt(age) : undefined,
          gender: gender || undefined,
          medicalHistory: medicalHistory || undefined
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.analysis) {
        // Convert backend response to frontend format
        const result = {
          possibleConditions: data.analysis.possibleConditions.map((condition: any) => ({
            name: condition.name,
            confidence: Math.round(condition.confidence * 100),
            severity: condition.severity || 'low'
          })),
          recommendations: data.analysis.recommendations.map((rec: any) => rec.text),
          riskLevel: data.analysis.riskAssessment?.riskLevel?.toLowerCase() || 'low',
          nextSteps: 'Consult a healthcare professional for proper diagnosis and treatment.',
          analysisSource: data.analysisSource || 'local'
        };

        setAnalysisResult(result);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Error analyzing symptoms:', error);
      
      // Fallback to demo result if API fails
      const fallbackResult = {
        possibleConditions: [
          { name: 'Medical Evaluation Needed', confidence: 80, severity: 'medium' },
          { name: 'Professional Assessment Required', confidence: 70, severity: 'medium' }
        ],
        recommendations: [
          'Consult a healthcare professional for proper diagnosis',
          'Monitor symptoms and note any changes',
          'Avoid self-medication without medical advice'
        ],
        riskLevel: 'medium',
        nextSteps: 'Schedule an appointment with a healthcare provider for proper evaluation.',
        analysisSource: 'fallback'
      };

      setAnalysisResult(fallbackResult);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Clear form handler
  const handleClearForm = () => {
    setSymptoms('');
    setAge('');
    setGender('');
    setMedicalHistory('');
    setAnalysisResult(null);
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
            {navLinks.map(link => (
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
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center" style={{ paddingTop: 180, paddingBottom: 64 }}>
        <div className="flex items-center justify-center mb-10" style={{ width: 120, height: 120, background: '#4ba3fa', borderRadius: 28 }}>
          {!logoError ? (
            <img src="/logo192.png" alt="MediCheck Icon" className="w-16 h-16 object-contain" onError={() => setLogoError(true)} />
          ) : (
            <span style={{ fontSize: 48 }}>🏥</span>
          )}
                </div>
        <h1 className="text-white font-extrabold text-center" style={{ 
          fontFamily: 'Montserrat, Arial, sans-serif', 
          fontSize: '4.5rem', 
          lineHeight: 1.1, 
          letterSpacing: '-2px', 
          marginBottom: 0,
          background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontWeight: '700',
          textShadow: '0 0 15px rgba(255, 255, 255, 0.3)'
        }}>MediCheck</h1>
        {/* AI-Powered Medical Analysis Platform Heading and Underline */}
        {/* FORCE HERO HEADING/UNDERLINE MARGIN */}
        <h2 className="force-hero-heading-margin text-white font-extrabold text-4xl md:text-5xl text-center" style={{ 
          fontFamily: 'Montserrat, Arial, sans-serif', 
          fontSize: '2.5rem', 
          marginBottom: 0,
          background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontWeight: '700',
          textShadow: '0 0 15px rgba(255, 255, 255, 0.3)'
        }}>AI-Powered Medical Analysis Platform</h2>
        <div className="force-hero-underline-margin w-32 h-1 rounded-full mx-auto" style={{ background: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%)', opacity: 0.8, marginBottom: 0 }} />
        <p className="text-[#b3c6e0] text-xl max-w-3xl text-center mb-10 font-medium leading-relaxed" style={{ fontSize: '1.25rem', marginTop: 0 }}>Advanced symptom analysis powered by cutting-edge artificial intelligence.<br />
          Transforming healthcare accessibility through cutting-edge AI technology and clinical-grade precision.
        </p>
        <Link to="/advanced" className="block mx-auto text-center mt-16 no-underline focus:outline-none" style={{
          background: 'linear-gradient(135deg, #2196f3, #1976d2)',
          color: 'white',
          padding: '1.4rem 4.5rem',
          borderRadius: 9999,
          fontWeight: 800,
          fontSize: '2rem',
          boxShadow: '0 10px 30px rgba(33, 150, 243, 0.3)',
          transition: 'all 0.3s',
          minWidth: 380,
          border: 'none',
          textDecoration: 'none',
        }}>
          Get Started Today
        </Link>
      </section>
      {/* Core Features Section */}
      <section className="w-full flex flex-col items-center justify-center mt-0 mb-16" style={{ marginTop: 0 }}>
        {/* GUARANTEED GAP OVERRIDE */}
        <h2 className="text-white font-extrabold text-6xl text-center" style={{ 
          fontFamily: 'Montserrat, Arial, sans-serif', 
          fontSize: '3.5rem', 
          marginBottom: 0,
          background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontWeight: '700',
          textShadow: '0 0 15px rgba(255, 255, 255, 0.3)'
        }}>Core Features</h2>
        <div className="w-32 h-1 rounded-full mx-auto" style={{ background: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%)', opacity: 0.8, marginBottom: 0 }} />
        {/* FORCE SUBTITLE SPACING */}
        <p className="force-core-subtitle-spacing text-[#b3c6e0] text-2xl text-center max-w-2xl" style={{ fontSize: '1.5rem', marginTop: '-0.5rem' }}>Discover what makes MediCheck the trusted choice for millions of users worldwide</p>
        {/* FORCE FEATURE GAP */}
        <div className="w-full flex flex-row justify-center force-feature-gap flex-wrap">
          {features.map((feature, idx) => (
            <div
              key={feature.title}
              className="feature-card flex-1 rounded-[32px] p-12 relative group transition-all duration-300 m-4"
              style={{ maxWidth: 400, minWidth: 320, minHeight: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 48, borderRadius: 32, overflow: 'hidden' }}
            >
              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                border: '3px solid',
                borderImage: feature.title === 'Medical Ethics'
                  ? 'linear-gradient(90deg, #f43f5e 0%, #fbbf24 100%) 1'
                  : 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%) 1',
                opacity: 0.9,
                borderRadius: 32,
                boxSizing: 'border-box',
                clipPath: 'inset(0 0 0 0 round 32px)'
              }} />
              <div className="relative z-10 flex flex-col items-center w-full">
                <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>{feature.icon}</div>
                <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>{feature.title}</h3>
                <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>{feature.desc}</p>
                <ul className="text-left mt-4">
                  {feature.items.map((item, i) => (
                    <li key={item} className="flex items-center mb-2 text-[#22d36b] font-bold text-lg">
                      <span style={{ fontSize: 20, marginRight: 8 }}>✔️</span>
                      <span className="text-[#e0e7ef] font-bold" style={{ color: '#e0e7ef' }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Hover effect for card */}
              <style>{`
                .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
              `}</style>
            </div>
          ))}
                </div>
      </section>
      {/* Cutting-Edge Technology Section */}
      <section className="w-full flex flex-col items-center justify-center mt-24 mb-16">
        {/* FORCE HEADING/UNDERLINE MARGIN */}
        <h2 className="force-core-heading-margin text-white font-extrabold text-6xl text-center" style={{ 
          fontFamily: 'Montserrat, Arial, sans-serif', 
          fontSize: '3.5rem',
          background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontWeight: '700',
          textShadow: '0 0 15px rgba(255, 255, 255, 0.3)'
        }}>Cutting-Edge Technology</h2>
        <div className="force-core-underline-margin w-32 h-1 rounded-full mx-auto" style={{ background: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%)', opacity: 0.8 }} />
        <p className="text-[#b3c6e0] text-2xl text-center mb-12 max-w-2xl" style={{ fontSize: '1.5rem' }}>Powered by advanced infrastructure and innovative solutions</p>
        <div className="max-w-6xl px-8 mx-auto">
          <div className="w-full flex flex-row justify-center force-feature-gap flex-nowrap md:flex-nowrap flex-wrap">
                          {/* Advanced AI */}
              <div className="feature-card flex-1 rounded-[32px] p-12 pt-16 relative group transition-all duration-300 m-4" style={{ maxWidth: 400, minWidth: 280, minHeight: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 64, overflow: 'hidden' }}>
                              <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{ border: '3px solid', borderImage: 'linear-gradient(90deg, #fb7185 0%, #fbbf24 100%) 1', opacity: 0.9, borderRadius: 32, boxSizing: 'border-box', clipPath: 'inset(0 0 0 0 round 32px)' }} />
              <div className="relative z-10 flex flex-col items-center w-full">
                <span className="flex items-center justify-center mx-auto mb-8" style={{ background: '#fb7185', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>🧠</span>
                <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Advanced AI</h3>
                <p className="text-[#e0e7ef] text-lg text-center">Machine learning algorithms trained on extensive medical datasets</p>
              </div>
            </div>
                          {/* Cloud Infrastructure */}
              <div className="feature-card flex-1 rounded-[32px] p-12 pt-16 relative group transition-all duration-300 m-4" style={{ maxWidth: 400, minWidth: 280, minHeight: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 64, overflow: 'hidden' }}>
                              <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{ border: '3px solid', borderImage: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%) 1', opacity: 0.9, borderRadius: 32, boxSizing: 'border-box', clipPath: 'inset(0 0 0 0 round 32px)' }} />
              <div className="relative z-10 flex flex-col items-center w-full">
                <span className="flex items-center justify-center mx-auto mb-8" style={{ background: '#38bdf8', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>☁️</span>
                <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Cloud Infrastructure</h3>
                <p className="text-[#e0e7ef] text-lg text-center">Scalable, secure cloud platform with 99.9% uptime guarantee</p>
              </div>
            </div>
                          {/* Real-time Processing */}
              <div className="feature-card flex-1 rounded-[32px] p-12 pt-16 relative group transition-all duration-300 m-4" style={{ maxWidth: 400, minWidth: 280, minHeight: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 64, overflow: 'hidden' }}>
                              <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{ border: '3px solid', borderImage: 'linear-gradient(90deg, #fbbf24 0%, #f59e42 100%) 1', opacity: 0.9, borderRadius: 32, boxSizing: 'border-box', clipPath: 'inset(0 0 0 0 round 32px)' }} />
              <div className="relative z-10 flex flex-col items-center w-full">
                <span className="flex items-center justify-center mx-auto mb-8" style={{ background: '#fbbf24', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>⚡</span>
                <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Real-time Processing</h3>
                <p className="text-[#e0e7ef] text-lg text-center">Instant analysis with sub-2-second response times</p>
              </div>
            </div>
          </div>
          {/* Medical Disclaimer Box below the cards */}
          <div className="w-full flex justify-center" style={{ marginTop: 48 }}>
            <div
              className="relative w-full"
              style={{
                maxWidth: 1200,
                margin: '0 auto',
                borderRadius: 32,
                padding: '3rem',
                background: 'linear-gradient(90deg, #434a7c 0%, #3b367c 100%)',
                boxShadow: '0 8px 32px 0 rgba(56,189,248,0.10)',
                border: '1.5px solid #ffb300',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -20,
                  left: 24,
                  zIndex: 10,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    background: '#ffb300',
                    borderRadius: '50%',
                    width: 40,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px 0 rgba(0,0,0,0.08)',
                    border: '2px solid #fff',
                  }}
                >
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="12" fill="none" />
                    <path d="M12 7v4m0 4h.01" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="17" r="1" fill="#fff" />
                  </svg>
                </span>
              </div>
              <h3 className="text-[#ffb300] font-extrabold text-2xl mb-4">Important Medical Disclaimer</h3>
              <p className="text-white mb-4">MediCheck is not a substitute for professional medical advice, diagnosis, or treatment. Our platform provides preliminary health insights based on AI analysis and should be used as a complement to, not replacement for, professional medical care.</p>
              <p className="text-white font-bold">Always consult a qualified healthcare professional for medical concerns, especially in emergency situations.</p>
            </div>
            </div>
          </div>
        </section>
      {/* Symptom Analysis Form Section */}
      <div className="w-full flex justify-center" style={{ marginTop: 64, marginBottom: 64 }}>
        <div
          className="relative w-full"
          style={{
            maxWidth: 1230,
            margin: '0 auto',
            borderRadius: 20,
            padding: '3rem',
            background: 'rgba(255,255,255,0.05)',
            boxShadow: '0 8px 32px 0 rgba(56,189,248,0.10)',
            border: '1.5px solid #90caf9',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            position: 'relative',
            backdropFilter: 'blur(10px)',
            marginBottom: 48,
          }}
        >
          <h2 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 800, 
            textAlign: 'center', 
            marginBottom: 12, 
            fontFamily: 'Montserrat, Arial, sans-serif',
            background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 15px rgba(255, 255, 255, 0.3)'
          }}>Symptom Analysis</h2>
          <p style={{ color: '#90caf9', fontSize: '1.3rem', textAlign: 'center', marginBottom: 40 }}>Describe your symptoms in detail to receive a preliminary analysis</p>
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <div className="form-group mb-8">
              <label htmlFor="symptoms" className="block mb-2 font-bold text-lg text-white">
                Describe Your Symptoms *
              </label>
              <textarea
                id="symptoms"
                name="symptoms"
                className="form-field w-full bg-white/20 border border-blue-200" 
                style={{ borderRadius: 14, padding: 24, color: '#fff', fontSize: '1.1rem', background: 'rgba(255,255,255,0.13)', boxSizing: 'border-box', minHeight: 180 }}
                placeholder="Describe your symptoms in detail (e.g., fever, headache, fatigue, chest pain, etc.)"
                required
                maxLength={1000}
                value={symptoms}
                onChange={handleSymptomsChange}
                // boxSizing and width are included above
              />
              <small className="block mt-2 text-[#90caf9]">
                {symptoms.length}/1000 characters - Be as specific as possible. Include duration, severity, and any other relevant details.
              </small>
              </div>
            <div className="form-group mb-8">
              <label htmlFor="age" className="block mb-2 font-bold text-lg text-white">
                Age (optional)
              </label>
              <input
                type="number"
                id="age"
                name="age"
                className="form-field w-full bg-white/20 border border-blue-200"
                style={{ borderRadius: 14, padding: 20, color: '#fff', fontSize: '1.1rem', background: 'rgba(255,255,255,0.13)', boxSizing: 'border-box' }}
                placeholder="Enter your age"
                min={1}
                max={120}
                value={age}
                onChange={handleAgeChange}
                // boxSizing and width are included above
              />
            </div>
            <div className="form-group mb-8">
              <label htmlFor="gender" className="block mb-2 font-bold text-lg text-white">
                Gender (optional)
              </label>
              <select
                id="gender"
                name="gender"
                className="form-field w-full bg-white/20 border border-blue-200"
                style={{ borderRadius: 14, padding: 20, color: '#fff', fontSize: '1.1rem', background: 'rgba(255,255,255,0.13)', boxSizing: 'border-box' }}
                value={gender}
                onChange={handleGenderChange}
                // boxSizing and width are included above
              >
                <option value="" style={{ color: '#222' }}>Select gender</option>
                <option value="male" style={{ color: '#222' }}>Male</option>
                <option value="female" style={{ color: '#222' }}>Female</option>
                <option value="other" style={{ color: '#222' }}>Other</option>
                <option value="prefer-not-to-say" style={{ color: '#222' }}>Prefer not to say</option>
              </select>
            </div>
            <div className="form-group mb-8">
              <label htmlFor="medical-history" className="block mb-2 font-bold text-lg text-white">
                Medical History (optional)
              </label>
              <textarea
                id="medical-history"
                name="medical-history"
                className="form-field w-full bg-white/20 border border-blue-200"
                style={{ borderRadius: 14, padding: 24, color: '#fff', fontSize: '1.1rem', background: 'rgba(255,255,255,0.13)', minHeight: 80, boxSizing: 'border-box' }}
                placeholder="e.g., diabetes, hypertension, asthma (separate with commas)"
                value={medicalHistory}
                onChange={handleMedicalHistoryChange}
                // boxSizing and width are included above
              />
              <small className="block mt-2 text-[#90caf9]">
                List any existing medical conditions that might be relevant
              </small>
            </div>
            {/* Tips for Better Analysis */}
            <div style={{ background: 'rgba(33,150,243,0.10)', border: '1px solid #90caf9', borderRadius: 16, padding: '1.5rem', marginBottom: 32 }}>
              <h4 style={{ color: '#64b5f6', marginBottom: 12, fontWeight: 700, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 20, marginRight: 8 }}>💡</span> Tips for Better Analysis
              </h4>
              <ul style={{ color: '#bbdefb', fontSize: '1rem', paddingLeft: 20, margin: 0 }}>
                <li style={{ marginBottom: 6 }}>Be specific about symptom duration and severity</li>
                <li style={{ marginBottom: 6 }}>Include all relevant symptoms, even if they seem minor</li>
                <li style={{ marginBottom: 6 }}>Mention any recent injuries, travel, or exposure to illness</li>
                <li style={{ marginBottom: 6 }}>Note any medications you're currently taking</li>
              </ul>
                </div>
            {/* Buttons */}
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 32 }}>
              <button type="button" onClick={handleClearForm} style={{ padding: '1rem 2.5rem', borderRadius: 10, fontWeight: 600, background: 'rgba(255,255,255,0.10)', color: '#e3f2fd', border: '1px solid #90caf9', fontSize: '1.1rem', cursor: 'pointer', transition: 'all 0.3s', outline: 'none' }}>Clear Form</button>
              <button type="submit" disabled={isAnalyzing} style={{ padding: '1rem 2.5rem', borderRadius: 10, fontWeight: 600, background: isAnalyzing ? 'rgba(255,255,255,0.3)' : 'linear-gradient(90deg, #2196f3, #1976d2)', color: '#fff', border: 'none', fontSize: '1.1rem', cursor: isAnalyzing ? 'not-allowed' : 'pointer', transition: 'all 0.3s', outline: 'none' }}>
                {isAnalyzing ? 'Analyzing...' : 'Analyze Symptoms'}
              </button>
              </div>
          </form>

          {/* Loading State */}
          {isAnalyzing && (
            <div style={{ textAlign: 'center', marginTop: 32, padding: '2rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: 16 }}>🔬</div>
              <div style={{ color: '#64b5f6', fontSize: '1.2rem', fontWeight: 600 }}>Analyzing your symptoms...</div>
              <div style={{ color: '#90caf9', fontSize: '1rem', marginTop: 8 }}>Please wait while our AI processes your information</div>
            </div>
          )}

          {/* Analysis Results */}
          {analysisResult && (
            <div style={{ 
              marginTop: 32, 
              background: 'rgba(255,255,255,0.05)', 
              borderRadius: 20, 
              padding: '2rem',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)'
            }}>
              <h3 style={{ 
                fontSize: '2rem', 
                fontWeight: 700, 
                textAlign: 'center', 
                marginBottom: 8,
                background: 'linear-gradient(135deg, #4caf50, #8bc34a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Analysis Complete!</h3>
              {analysisResult.analysisSource && (
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                  <span style={{ 
                    fontSize: '0.9rem', 
                    color: analysisResult.analysisSource === 'ai' ? '#4caf50' : '#ff9800',
                    background: analysisResult.analysisSource === 'ai' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 152, 0, 0.1)',
                    padding: '0.3rem 0.8rem',
                    borderRadius: 12,
                    border: `1px solid ${analysisResult.analysisSource === 'ai' ? '#4caf50' : '#ff9800'}`
                  }}>
                    {analysisResult.analysisSource === 'ai' ? '🤖 AI-Powered Analysis' : '📊 Local Analysis'}
                  </span>
                </div>
              )}

              {/* Risk Level */}
              <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <div style={{ 
                  display: 'inline-block',
                  padding: '0.5rem 1.5rem',
                  borderRadius: 20,
                  background: analysisResult.riskLevel === 'low' ? 'rgba(76, 175, 80, 0.2)' : analysisResult.riskLevel === 'medium' ? 'rgba(255, 152, 0, 0.2)' : 'rgba(244, 67, 54, 0.2)',
                  color: analysisResult.riskLevel === 'low' ? '#4caf50' : analysisResult.riskLevel === 'medium' ? '#ff9800' : '#f44336',
                  fontWeight: 600,
                  fontSize: '1.1rem'
                }}>
                  Risk Level: {analysisResult.riskLevel.toUpperCase()}
                </div>
              </div>

              {/* Possible Conditions */}
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ color: '#64b5f6', fontSize: '1.3rem', fontWeight: 600, marginBottom: 16 }}>Possible Conditions:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {analysisResult.possibleConditions.map((condition: any, index: number) => (
                    <div key={index} style={{ 
                      background: 'rgba(255,255,255,0.05)', 
                      padding: '1rem', 
                      borderRadius: 12,
                      border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: '#fff', fontWeight: 600, fontSize: '1.1rem' }}>{condition.name}</span>
                        <span style={{ 
                          color: condition.confidence >= 70 ? '#4caf50' : condition.confidence >= 50 ? '#ff9800' : '#f44336',
                          fontWeight: 600,
                          fontSize: '1rem'
                        }}>
                          {condition.confidence}% confidence
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ color: '#64b5f6', fontSize: '1.3rem', fontWeight: 600, marginBottom: 16 }}>Recommendations:</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {analysisResult.recommendations.map((rec: string, index: number) => (
                    <li key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      marginBottom: 8,
                      color: '#e3f2fd',
                      fontSize: '1rem'
                    }}>
                      <span style={{ marginRight: 12, fontSize: '1.2rem' }}>✅</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Next Steps */}
              <div style={{ 
                background: 'rgba(33, 150, 243, 0.1)', 
                border: '1px solid #2196f3', 
                borderRadius: 12, 
                padding: '1rem',
                marginTop: 16
              }}>
                <h4 style={{ color: '#2196f3', fontSize: '1.2rem', fontWeight: 600, marginBottom: 8 }}>Next Steps:</h4>
                <p style={{ color: '#e3f2fd', fontSize: '1rem', margin: 0 }}>{analysisResult.nextSteps}</p>
              </div>

              {/* Doctor Recommendations Button */}
              <div style={{ textAlign: 'center', marginTop: 24 }}>
                <button
                  onClick={() => setShowDoctorRecommendations(true)}
                  style={{
                    background: 'linear-gradient(135deg, #ff9800, #f57c00)',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: 12,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    margin: '0 auto'
                  }}
                >
                  🏥 Find Specialist Doctors
                </button>
              </div>
            </div>
          )}

          {/* Doctor Recommendations Component */}
          {showDoctorRecommendations && (
            <div style={{ marginTop: '2rem' }}>
              <DoctorRecommendations 
                disease={analysisResult.possibleConditions[0]?.name || 'your condition'}
                onClose={() => setShowDoctorRecommendations(false)}
              />
            </div>
          )}
          </div>
      </div>
    </div>
  );
};

export default Home;