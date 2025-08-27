import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Advance', href: '/advanced' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const About: React.FC = () => {
  const [activeMission, setActiveMission] = useState('mission');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const missionContent = {
    mission: "MediCheck is a cutting-edge, AI-powered healthcare platform designed to bridge the gap between patients and medical professionals. Our mission is to provide accessible, accurate, and trustworthy preliminary health assessments while maintaining the highest standards of medical ethics and data security.",
    why: "With 2.5M+ trusted users and FDA registration, MediCheck stands out through clinical excellence, enterprise-grade security, user-centered design, and unwavering commitment to medical ethics. Our AI algorithms are validated by medical professionals and continuously improved through real-world feedback.",
    impact: "Since our launch, MediCheck has processed millions of health assessments, helping users make informed decisions about their health. Our platform has improved healthcare accessibility globally, reduced unnecessary emergency visits, and empowered individuals to take proactive steps in their health journey."
  };

  const features = [
    {
      icon: <span className="flex items-center justify-center mx-auto" style={{ background: '#38bdf8', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>🔬</span>,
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
      desc: 'Our intuitive interface designed for users of all technical levels, with accessibility features and multilingual support.',
      items: [
        'Accessibility compliant',
        'Multilingual support',
        'Mobile optimized',
      ],
    },
    {
      icon: <span className="flex items-center justify-center mx-auto" style={{ background: '#f43f5e', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>💚</span>,
      title: 'Medical Ethics',
      desc: 'Committed to medical ethics, transparency, and responsible AI development with ongoing clinical validation.',
      items: [
        'Ethical AI',
        'Transparency',
        'Continuous validation',
      ],
    },
  ];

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
              <span style={{ fontSize: 32 }}>🏥</span>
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

      <main className="max-w-7xl mx-auto px-8 py-12" style={{ paddingTop: '6rem' }}>
        {/* Hero Section */}
        <section className="text-center py-16 mb-16">
          <h1 className="font-black mb-4" style={{
            background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '700',
            textShadow: '0 0 15px rgba(255, 255, 255, 0.3)',
            fontSize: '5rem',
            lineHeight: '1.2'
          }}>
            About MediCheck
          </h1>
          <p className="text-xl text-blue-200 mb-8 max-w-4xl mx-auto leading-relaxed">
            Transforming healthcare accessibility through cutting-edge AI technology and clinical-grade precision
          </p>
          

        </section>

        {/* Mission Statement - Using Advanced Features Page Style */}
        <section className="mb-16">
          <div className="text-center mb-16">
            <div className="flex gap-12 justify-center">
              {[
                { id: 'mission', label: 'Our Mission', icon: '🎯' },
                { id: 'why', label: 'Why Choose Us', icon: '✓' },
                { id: 'impact', label: 'Our Impact', icon: '📈' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setActiveMission(btn.id)}
                  className={`nav-tab ${activeMission === btn.id ? 'active' : ''}`}
                >
                  <span>{btn.icon}</span>
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="feature-card" style={{ marginTop: '2rem', marginLeft: '3rem', marginRight: '3rem', overflow: 'hidden' }}>
            <div className="card-header">
              <div className="card-icon" style={{ background: 'linear-gradient(135deg, #4caf50, #388e3c)' }}>
                {activeMission === 'mission' ? '🎯' : activeMission === 'why' ? '✓' : '📈'}
              </div>
              <h2 className="card-title">
                {activeMission === 'mission' ? 'Our Mission' : activeMission === 'why' ? 'Why Choose Us' : 'Our Impact'}
              </h2>
            </div>
            <div className="text-center">
              <p className="text-lg text-blue-100 leading-relaxed max-w-4xl mx-auto transition-opacity duration-300">
                {missionContent[activeMission as keyof typeof missionContent]}
              </p>
            </div>
          </div>
        </section>

        {/* Key Features Section - Using Home Page 4-Box Style */}
        <section className="w-full flex flex-col items-center justify-center mb-16">
          <h2 className="text-white font-extrabold text-6xl text-center" style={{ 
            fontFamily: 'Montserrat, Arial, sans-serif', 
            fontSize: '3.5rem', 
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '700',
            textShadow: '0 0 15px rgba(255, 255, 255, 0.3)'
          }}>
            Discover what makes MediCheck the trusted choice for millions of users worldwide
          </h2>
          <div className="w-32 h-1 rounded-full mx-auto" style={{ background: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%)', opacity: 0.8, marginBottom: 0, marginTop: '-0.5rem' }} />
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

        {/* Technology Stack - Using Home Page 3-Box Style */}
        <section className="w-full flex flex-col items-center justify-center mb-16">
          <h2 className="text-white font-extrabold text-6xl text-center" style={{ 
            fontFamily: 'Montserrat, Arial, sans-serif', 
            fontSize: '3.5rem',
            background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '700',
            textShadow: '0 0 15px rgba(255, 255, 255, 0.3)'
          }}>Powered by advanced infrastructure and innovative solutions</h2>
          <div className="w-32 h-1 rounded-full mx-auto" style={{ background: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%)', opacity: 0.8 }} />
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
          </div>
        </section>

        {/* Medical Disclaimer - Using Home Page Style */}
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
                background: '#ffb300',
                borderRadius: '50%',
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 'bold',
                color: '#000',
                boxShadow: '0 4px 12px rgba(255, 179, 0, 0.3)'
              }}
            >
              ⚠
            </div>
            <div style={{ marginTop: 8 }}>
              <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>
                Important Medical Disclaimer
              </h3>
              <div className="space-y-4 text-blue-100 leading-relaxed">
                <p className="text-lg">
                  MediCheck is not a substitute for professional medical advice, diagnosis, or treatment. Our platform provides preliminary health insights based on AI analysis and should be used as a complement to, not replacement for, professional medical care.
                </p>
                <p className="text-lg font-semibold text-yellow-300">
                  Always consult a qualified healthcare professional for medical concerns, especially in emergency situations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <section className="text-center" style={{ padding: '2rem 0', marginTop: '5rem' }}>
          <h2 className="text-5xl font-bold text-white mb-8">Ready to Experience MediCheck?</h2>
          <p className="text-purple-200 mb-10 text-xl">Join millions of users who trust MediCheck for their healthcare needs</p>
          <button 
            className="text-white px-12 py-5 rounded-lg text-xl font-bold transition-all duration-300 flex items-center gap-3 mx-auto"
            style={{
              backgroundColor: '#10b981',
              border: 'none',
              outline: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#059669';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#10b981';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span>Get Started Today</span>
            <span style={{ fontSize: '3.2em' }}>→</span>
          </button>
        </section>
      </main>
    </div>
  );
};

export default About;