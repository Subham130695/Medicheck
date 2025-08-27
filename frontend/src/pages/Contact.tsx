import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Advance', href: '/advanced' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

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
         <section className="text-center py-16 mb-24">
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
            Contact & Support
          </h1>
          <p className="text-xl text-blue-200 mb-8 max-w-4xl mx-auto leading-relaxed">
            Our dedicated support team is here to assist you 24/7. Get in touch for technical support, enterprise inquiries, or general assistance with MediCheck.
          </p>
                 </section>

         {/* Spacer for visual gap between Hero and Support Options */}
         <div style={{ height: '6rem', width: '100%' }}></div>

                                    {/* Support Options Grid */}
          <section className="mb-16">
            <div className="w-full flex flex-row justify-center force-feature-gap flex-nowrap md:flex-nowrap flex-wrap">
                                                                                                                       {/* Email Support */}
                 <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                   style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
                  {/* Gradient Border */}
                  <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                    border: '3px solid',
                    borderImage: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%) 1',
                    opacity: 0.9,
                    borderRadius: 32,
                    boxSizing: 'border-box'
                  }} />
                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                    <span className="flex items-center justify-center mx-auto" style={{ background: '#38bdf8', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>📧</span>
                  </div>
                  <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Email Support</h3>
                  <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                    Get comprehensive support via email for detailed inquiries and technical assistance
                  </p>
                                     <a 
                     href="mailto:support@medicheck.com" 
                     className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
                     style={{ background: 'linear-gradient(to right, #10b981, #059669)' }}
                   >
                     <span>support@medicheck.com</span>
                     <span>→</span>
                   </a>
                </div>
                {/* Hover effect for card */}
                <style>{`
                  .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
                `}</style>
              </div>

                                                                                                                       {/* Phone Support */}
                 <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                   style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
                 {/* Gradient Border */}
                 <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                   border: '3px solid',
                   borderImage: 'linear-gradient(90deg, #06b6d4 0%, #0891b2 100%) 1',
                   opacity: 0.9,
                   borderRadius: 32,
                   boxSizing: 'border-box'
                 }} />
                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                    <span className="flex items-center justify-center mx-auto" style={{ background: '#06b6d4', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>📞</span>
                  </div>
                  <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Phone Support</h3>
                  <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                    Call our expert team for immediate assistance and real-time problem resolution
                  </p>
                                     <a 
                     href="tel:+1-800-MEDICHECK" 
                     className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
                     style={{ background: 'linear-gradient(to right, #10b981, #059669)' }}
                   >
                     <span>+1-800-MEDICHECK</span>
                     <span>→</span>
                   </a>
                </div>
                {/* Hover effect for card */}
                <style>{`
                  .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
                `}</style>
              </div>

                                                                                                                       {/* Response Time */}
                 <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                   style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
                 {/* Gradient Border */}
                 <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                   border: '3px solid',
                   borderImage: 'linear-gradient(90deg, #a21caf 0%, #7c3aed 100%) 1',
                   opacity: 0.9,
                   borderRadius: 32,
                   boxSizing: 'border-box'
                 }} />
                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                    <span className="flex items-center justify-center mx-auto" style={{ background: '#a21caf', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>⏰</span>
                  </div>
                  <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Response Time</h3>
                  <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                    We typically respond within 2-4 hours during business hours
                  </p>
                  <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 text-green-300 px-4 py-2 rounded-full font-semibold">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Active Support</span>
                  </div>
                </div>
                {/* Hover effect for card */}
                <style>{`
                  .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
                `}</style>
              </div>
            </div>
          </section>

          {/* Spacer for visual gap */}
          <div style={{ height: '8rem', width: '100%' }}></div>

          {/* Expert Team and Live Chat Section */}
          <section className="mb-32">
            <div className="w-full flex flex-row justify-center force-feature-gap flex-nowrap md:flex-nowrap flex-wrap">
                                                                                                                       {/* Expert Team */}
                 <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                   style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
                 {/* Gradient Border */}
                 <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                   border: '3px solid',
                   borderImage: 'linear-gradient(90deg, #f43f5e 0%, #fbbf24 100%) 1',
                   opacity: 0.9,
                   borderRadius: 32,
                   boxSizing: 'border-box'
                 }} />
                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                    <span className="flex items-center justify-center mx-auto" style={{ background: '#f43f5e', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>👥</span>
                  </div>
                  <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Expert Team</h3>
                  <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                    Our support team includes medical professionals and tech experts
                  </p>
                                     <button className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg" style={{ background: 'linear-gradient(to right, #10b981, #059669)' }}>
                     <span>Meet Our Team</span>
                     <span>→</span>
                   </button>
                </div>
                {/* Hover effect for card */}
                <style>{`
                  .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
                `}</style>
              </div>

                                                                                                                       {/* Live Chat */}
                 <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                   style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
                 {/* Gradient Border */}
                 <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                   border: '3px solid',
                   borderImage: 'linear-gradient(90deg, #fbbf24 0%, #f59e42 100%) 1',
                   opacity: 0.9,
                   borderRadius: 32,
                   boxSizing: 'border-box'
                 }} />
                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                    <span className="flex items-center justify-center mx-auto" style={{ background: '#fbbf24', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>💬</span>
                  </div>
                  <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Live Chat</h3>
                  <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                    Coming soon! Real-time chat support for instant assistance
                  </p>
                  <button className="inline-flex items-center gap-2 bg-gray-500/50 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 opacity-60 cursor-not-allowed">
                    <span>Coming Soon</span>
                  </button>
                </div>
                {/* Hover effect for card */}
                <style>{`
                  .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
                `}</style>
              </div>
            </div>
          </section>

                                                                       {/* Enterprise Support Section */}
                                                                                       <section className="mb-16">
                               {/* Spacer for visual gap around Enterprise Support container */}
                <div style={{ padding: '4rem' }}>
                  <div className="feature-card rounded-[32px] p-16 relative group transition-all duration-300" 
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: 32,
                      overflow: 'hidden'
                    }}>
               <h2 className="font-black mb-8 text-center" style={{
                 background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
                 WebkitBackgroundClip: 'text',
                 WebkitTextFillColor: 'transparent',
                 backgroundClip: 'text',
                 fontWeight: '700',
                 textShadow: '0 0 15px rgba(255, 255, 255, 0.3)',
                 fontSize: '4rem',
                 lineHeight: '1.2',
                 fontFamily: 'Montserrat, Arial, sans-serif'
               }}>
                 Enterprise Support
               </h2>
              <div className="w-full flex flex-row justify-center force-feature-gap flex-nowrap md:flex-nowrap flex-wrap">
                                                                                                               {/* Enterprise Security */}
               <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                 style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
               {/* Gradient Border */}
               <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                 border: '3px solid',
                 borderImage: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%) 1',
                 opacity: 0.9,
                 borderRadius: 32,
                 boxSizing: 'border-box'
               }} />
               <div className="relative z-10 flex flex-col items-center w-full">
                 <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                   <span className="flex items-center justify-center mx-auto" style={{ background: '#38bdf8', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>🔒</span>
                 </div>
                 <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Enterprise Security</h3>
                 <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                   Dedicated Security Team with custom protocols and compliance assistance
                 </p>
                 <ul className="text-left mt-4">
                   <li className="flex items-center mb-2 text-[#22d36b] font-bold text-lg">
                     <span style={{ fontSize: 20, marginRight: 8 }}>✔️</span>
                     <span className="text-[#e0e7ef] font-bold" style={{ color: '#e0e7ef' }}>Custom security protocols</span>
                   </li>
                   <li className="flex items-center mb-2 text-[#22d36b] font-bold text-lg">
                     <span style={{ fontSize: 20, marginRight: 8 }}>✔️</span>
                     <span className="text-[#e0e7ef] font-bold" style={{ color: '#e0e7ef' }}>HIPAA, SOC 2, GDPR compliance</span>
                   </li>
                 </ul>
               </div>
               {/* Hover effect for card */}
               <style>{`
                 .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
               `}</style>
             </div>

                                                                                                               {/* Premium Support */}
               <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                 style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
               {/* Gradient Border */}
               <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                 border: '3px solid',
                 borderImage: 'linear-gradient(90deg, #f43f5e 0%, #fbbf24 100%) 1',
                 opacity: 0.9,
                 borderRadius: 32,
                 boxSizing: 'border-box'
               }} />
               <div className="relative z-10 flex flex-col items-center w-full">
                 <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                   <span className="flex items-center justify-center mx-auto" style={{ background: '#f43f5e', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>⭐</span>
                 </div>
                 <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Premium Support</h3>
                 <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                   Priority Response with dedicated account management
                 </p>
                 <ul className="text-left mt-4">
                   <li className="flex items-center mb-2 text-[#22d36b] font-bold text-lg">
                     <span style={{ fontSize: 20, marginRight: 8 }}>✔️</span>
                     <span className="text-[#e0e7ef] font-bold" style={{ color: '#e0e7ef' }}>1-hour response time</span>
                   </li>
                   <li className="flex items-center mb-2 text-[#22d36b] font-bold text-lg">
                     <span style={{ fontSize: 20, marginRight: 8 }}>✔️</span>
                     <span className="text-[#e0e7ef] font-bold" style={{ color: '#e0e7ef' }}>Dedicated account manager</span>
                   </li>
                 </ul>
               </div>
               {/* Hover effect for card */}
               <style>{`
                 .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
               `}</style>
             </div>
           </div>
            </div>
            </div>
          </section>

                                     {/* Business Hours Section */}
          <section className="mb-16">
                         {/* Spacer for visual gap around Business Hours container */}
             <div style={{ padding: '4rem' }}>
               <div className="feature-card rounded-[32px] p-16 relative group transition-all duration-300" 
                 style={{ 
                   background: 'rgba(255, 255, 255, 0.05)', 
                   backdropFilter: 'blur(10px)',
                   border: '1px solid rgba(255, 255, 255, 0.1)',
                   borderRadius: 32,
                   overflow: 'hidden'
                 }}>
                <h2 className="font-black mb-8 text-center" style={{
                  background: 'linear-gradient(135deg, #ffffff, #e3f2fd)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontWeight: '700',
                  textShadow: '0 0 15px rgba(255, 255, 255, 0.3)',
                  fontSize: '4rem',
                  lineHeight: '1.2',
                  fontFamily: 'Montserrat, Arial, sans-serif'
                }}>
                  Business Hours & Support Tiers
                </h2>
                <div className="w-full flex flex-row justify-center force-feature-gap flex-nowrap md:flex-nowrap flex-wrap">
                                                                                                               {/* Email Support Hours */}
               <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                 style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
               {/* Gradient Border */}
               <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                 border: '3px solid',
                 borderImage: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%) 1',
                 opacity: 0.9,
                 borderRadius: 32,
                 boxSizing: 'border-box'
               }} />
               <div className="relative z-10 flex flex-col items-center w-full">
                 <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                   <span className="flex items-center justify-center mx-auto" style={{ background: '#38bdf8', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>📧</span>
                 </div>
                 <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Email Support</h3>
                 <div className="text-[#22d36b] font-semibold mb-2 text-lg">24/7 Availability</div>
                 <p className="text-[#e0e7ef] text-lg text-center mb-4" style={{ minHeight: 80 }}>
                   We'll respond within 24 hours. Perfect for non-urgent inquiries.
                 </p>
                 <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 text-green-300 px-4 py-2 rounded-full font-semibold">
                   <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                   <span>Always Available</span>
                 </div>
               </div>
               {/* Hover effect for card */}
               <style>{`
                 .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
               `}</style>
             </div>

                                                                                                               {/* Phone Support Hours */}
               <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                 style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
               {/* Gradient Border */}
               <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                 border: '3px solid',
                 borderImage: 'linear-gradient(90deg, #f43f5e 0%, #fbbf24 100%) 1',
                 opacity: 0.9,
                 borderRadius: 32,
                 boxSizing: 'border-box'
               }} />
               <div className="relative z-10 flex flex-col items-center w-full">
                 <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                   <span className="flex items-center justify-center mx-auto" style={{ background: '#f43f5e', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>📞</span>
                 </div>
                 <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Phone Support</h3>
                 <div className="text-[#22d36b] font-semibold mb-2 text-lg">Monday - Friday</div>
                 <p className="text-[#e0e7ef] text-lg text-center mb-4" style={{ minHeight: 80 }}>
                   9:00 AM - 6:00 PM EST. For urgent matters and complex issues.
                 </p>
                 <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-4 py-2 rounded-full font-semibold">
                   <span>Business Hours</span>
                 </div>
               </div>
               {/* Hover effect for card */}
               <style>{`
                 .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
               `}</style>
             </div>
           </div>
            </div>
            </div>
          </section>

         {/* Spacer for visual gap between Business Hours and Additional Resources */}
         <div style={{ height: '6rem', width: '100%' }}></div>

         {/* Additional Resources */}
         <section className="mb-16">
           <div className="w-full flex flex-row justify-center force-feature-gap flex-nowrap md:flex-nowrap flex-wrap">
                                                                                                               {/* Documentation */}
               <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                 style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
               {/* Gradient Border */}
               <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                 border: '3px solid',
                 borderImage: 'linear-gradient(90deg, #38bdf8 0%, #06b6d4 100%) 1',
                 opacity: 0.9,
                 borderRadius: 32,
                 boxSizing: 'border-box'
               }} />
               <div className="relative z-10 flex flex-col items-center w-full">
                 <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                   <span className="flex items-center justify-center mx-auto" style={{ background: '#38bdf8', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>📚</span>
                 </div>
                 <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Documentation</h3>
                 <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                   Comprehensive guides and API documentation
                 </p>
                                   <button className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg" style={{ background: 'linear-gradient(to right, #10b981, #059669)' }}>
                    <span>View Docs</span>
                    <span>→</span>
                  </button>
               </div>
               {/* Hover effect for card */}
               <style>{`
                 .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
               `}</style>
             </div>

                                                                                                               {/* Training */}
               <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                 style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
               {/* Gradient Border */}
               <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                 border: '3px solid',
                 borderImage: 'linear-gradient(90deg, #a21caf 0%, #7c3aed 100%) 1',
                 opacity: 0.9,
                 borderRadius: 32,
                 boxSizing: 'border-box'
               }} />
               <div className="relative z-10 flex flex-col items-center w-full">
                 <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                   <span className="flex items-center justify-center mx-auto" style={{ background: '#a21caf', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>🎓</span>
                 </div>
                 <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Training</h3>
                 <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                   Custom training sessions for your team
                 </p>
                                   <button className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg" style={{ background: 'linear-gradient(to right, #10b981, #059669)' }}>
                    <span>Schedule Training</span>
                    <span>→</span>
                  </button>
               </div>
               {/* Hover effect for card */}
               <style>{`
                 .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
               `}</style>
             </div>

                                                                                                               {/* Status Page */}
               <div className="feature-card flex-1 rounded-[32px] p-8 pt-12 relative group transition-all duration-300 m-4" 
                 style={{ maxWidth: 320, minWidth: 240, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 32, paddingTop: 48, overflow: 'hidden' }}>
               {/* Gradient Border */}
               <div className="absolute inset-0 rounded-[32px] pointer-events-none z-0" style={{
                 border: '3px solid',
                 borderImage: 'linear-gradient(90deg, #fbbf24 0%, #f59e42 100%) 1',
                 opacity: 0.9,
                 borderRadius: 32,
                 boxSizing: 'border-box'
               }} />
               <div className="relative z-10 flex flex-col items-center w-full">
                 <div className="transition-transform duration-300 group-hover:scale-110 mb-8" style={{ marginTop: 0 }}>
                   <span className="flex items-center justify-center mx-auto" style={{ background: '#fbbf24', borderRadius: 16, width: 64, height: 64, fontSize: 32, transition: 'transform 0.3s' }}>⚡</span>
                 </div>
                 <h3 className="text-white font-extrabold text-2xl text-center mb-4" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>Status Page</h3>
                 <p className="text-[#e0e7ef] text-lg text-center mb-6" style={{ minHeight: 80 }}>
                   Real-time system status and updates
                 </p>
                                   <button className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg" style={{ background: 'linear-gradient(to right, #10b981, #059669)' }}>
                    <span>Check Status</span>
                    <span>→</span>
                  </button>
               </div>
               {/* Hover effect for card */}
               <style>{`
                 .group:hover { transform: translateY(-12px) scale(1.03); box-shadow: 0 16px 48px 0 rgba(56,189,248,0.18); }
               `}</style>
             </div>
           </div>
                   </section>

         {/* Spacer for visual gap between Additional Resources and Footer */}
         <div style={{ height: '6rem', width: '100%' }}></div>

         {/* Footer */}
                 <footer className="text-center py-12">
          <div className="max-w-4xl mx-auto">
                                                   <div className="text-white font-black text-5xl mb-4 flex items-center justify-center gap-2" style={{ fontWeight: 900 }}>
                <span style={{ fontSize: '2.5rem' }}>📍</span> MediCheck Headquarters
              </div>
            <p className="text-blue-200 mb-2">© 2025 MediCheck. All rights reserved.</p>
            <p className="text-blue-200 mb-4">Empowering healthcare through advanced AI technology</p>
                                                                                                       <div className="flex justify-center mb-4 flex-wrap" style={{ gap: '2rem' }}>
                 <a href="#" className="text-purple-400 transition-colors duration-200" style={{ textDecoration: 'underline', textUnderlineOffset: '2px', color: '#a78bfa' }} onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#ffffff'} onMouseLeave={(e) => (e.target as HTMLElement).style.color = '#a78bfa'}>Privacy Policy</a>
                 <a href="#" className="text-purple-400 transition-colors duration-200" style={{ textDecoration: 'underline', textUnderlineOffset: '2px', color: '#a78bfa' }} onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#ffffff'} onMouseLeave={(e) => (e.target as HTMLElement).style.color = '#a78bfa'}>Terms of Service</a>
                 <a href="#" className="text-purple-400 transition-colors duration-200" style={{ textDecoration: 'underline', textUnderlineOffset: '2px', color: '#a78bfa' }} onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#ffffff'} onMouseLeave={(e) => (e.target as HTMLElement).style.color = '#a78bfa'}>Cookie Policy</a>
               </div>
            <p className="text-blue-300 text-sm">Dedicated to improving global healthcare accessibility</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Contact;