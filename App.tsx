
import React, { useState, useMemo, useRef } from 'react';
import { ViewState, LostFoundItem, User, ItemStatus } from './types';
import { MOCK_ITEMS, INDUSTRIES } from './constants';

// --- Premium Interaction Components ---

const Neural3DVisual: React.FC = () => (
  <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden rounded-[3rem] bg-surface group">
    <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)', backgroundSize: '40px 40px' }}></div>
    
    <div className="relative w-80 h-80 animate-float flex items-center justify-center">
      <div className="absolute inset-[-40px] border-[0.5px] border-text/5 rounded-full animate-spin-slow"></div>
      <div className="absolute inset-[-20px] border-[0.5px] border-primary/20 rounded-full animate-spin-slow [animation-direction:reverse]"></div>
      
      <div className="relative w-64 h-64 bg-white/40 backdrop-blur-3xl rounded-full border border-white/20 shadow-[0_40px_100px_rgba(0,0,0,0.1)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path 
              d="M100,20 Q150,50 180,100 T100,180 T20,100 T100,20" 
              fill="none" 
              stroke="#71717A" 
              strokeWidth="0.5" 
              strokeDasharray="10 5"
              className="animate-[draw_10s_linear_infinite]"
            />
            <circle cx="100" cy="100" r="30" fill="url(#grad1)" className="animate-pulse" />
            <defs>
              <radialGradient id="grad1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#71717A" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#71717A" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
        
        <div className="absolute text-4xl animate-bounce [animation-duration:3s]">📱</div>
        <div className="absolute top-10 right-10 text-2xl animate-float">🔑</div>
        <div className="absolute bottom-12 left-8 text-3xl animate-float [animation-delay:1s]">🎧</div>
      </div>

      <div className="absolute -top-12 -right-8 glass-card px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
        Accuracy: 99.8%
      </div>
      <div className="absolute -bottom-8 -left-4 glass-card px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
        Matches: 2.4k/hr
      </div>
    </div>

    <div className="absolute bottom-8 text-[9px] font-bold uppercase tracking-[0.4em] text-muted opacity-40">
      Neural Matching Protocol v5.0
    </div>
  </div>
);

const MarqueeTicker: React.FC = () => (
  <div className="bg-text text-white py-3 overflow-hidden whitespace-nowrap border-b border-white/10 relative z-50">
    <div className="flex animate-marquee">
      {[...Array(6)].map((_, i) => (
        <React.Fragment key={i}>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] mx-10">
            MATCH FOUND: <span className="text-gray-400">NAVY MONCLER PUFFY COAT</span> <span className="text-primary ml-2">95% MATCH</span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] mx-10">
            NEW MATCH FOUND: <span className="text-gray-400">BLACK WOOL JACKET</span> <span className="text-primary ml-2">92% MATCH</span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] mx-10">
            NEW MATCH FOUND: <span className="text-gray-400">SILVER ANALOG WATCH</span> <span className="text-primary ml-2">89% MATCH</span>
          </span>
        </React.Fragment>
      ))}
    </div>
  </div>
);

const MovingAccuracyCard: React.FC = () => (
  <div className="bg-surface rounded-[2px] p-[1px] shadow-2xl overflow-hidden relative group">
    <div className="bg-white p-12 md:p-20 flex flex-col items-center text-center space-y-12 border border-border/20 relative z-10 overflow-hidden min-h-[500px] justify-center">
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-4/5 h-[1.5px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-[1.5px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="animated-dot-container mb-4">
        <div className="ripple"></div>
        <div className="ripple"></div>
        <div className="ripple"></div>
        <div className="w-6 h-6 bg-primary rounded-full relative z-20 shadow-[0_0_30px_#71717A] border-2 border-white"></div>
      </div>
      
      <h3 className="font-serif text-4xl md:text-5xl italic text-text leading-tight max-w-sm animate-fade-in px-4">
        "98.4% Accuracy in Matching High-Value Electronics"
      </h3>
      
      <div className="pt-10 border-t border-border/40 w-full max-w-[240px]">
        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-muted">
          VERIFICATION ENGINE V4.2
        </span>
      </div>
    </div>
  </div>
);

const ProtocolSection: React.FC = () => (
  <section className="py-16 px-8 lg:px-24 bg-white overflow-hidden border-b border-border/10">
    <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <div className="space-y-12 text-left">
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight text-text max-w-lg">
          A Sophisticated <br/>Recovery Protocol
        </h2>
        
        <div className="space-y-14">
          {[
            { 
              num: "01", 
              title: "DIGITAL FINGERPRINTING", 
              desc: "Our AI creates a unique data vector for every item submitted, analyzing textures, colors, and contextual clues." 
            },
            { 
              num: "02", 
              title: "REAL-TIME VERIFICATION", 
              desc: "Proprietary algorithms match reports instantly across our global network of transit hubs and venues." 
            },
            { 
              num: "03", 
              title: "SECURE HANDOVER", 
              desc: "Verified identity checks ensure items only return to their rightful owners through a structured protocol." 
            }
          ].map((item, idx) => (
            <div key={idx} className="flex items-start space-x-12 group">
              <span className="text-5xl font-serif text-primary opacity-60 font-bold mt-[-4px] group-hover:opacity-100 transition-all duration-500 group-hover:scale-110">
                {item.num}
              </span>
              <div className="space-y-4">
                <h4 className="text-xl md:text-2xl font-black uppercase tracking-[0.15em] text-text group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-muted text-lg leading-relaxed max-w-md font-light">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative pt-4 flex justify-center lg:justify-end">
        <div className="w-full max-w-xl">
          <MovingAccuracyCard />
        </div>
        <div className="absolute -top-16 -right-16 text-[25rem] font-serif text-text/[0.012] select-none -z-10 animate-float pointer-events-none">
          5
        </div>
      </div>
    </div>
  </section>
);

const Navbar: React.FC<{
  onNavigate: (view: ViewState, context?: ItemStatus) => void;
  user: User | null;
  onLogout: () => void;
}> = ({ onNavigate, user, onLogout }) => (
  <nav className="fixed top-0 left-0 w-full z-50 apple-nav border-b border-border/40 px-6 py-4 flex justify-between items-center">
    <div 
      className="flex items-center space-x-3 cursor-pointer group"
      onClick={() => onNavigate('landing')}
    >
      <div className="w-10 h-10 flex items-center justify-center bg-text text-white rounded-xl font-bold group-hover:scale-110 transition-transform text-lg">L</div>
      <span className="font-bold text-base tracking-tight">LOST&FOUND AI</span>
    </div>
    
    <div className="flex items-center space-x-8">
      <div className="hidden md:flex space-x-8 text-[13px] font-bold text-muted tracking-wide uppercase">
        <button onClick={() => onNavigate('dashboard')} className="hover:text-text transition-colors">Explorer</button>
        <button onClick={() => onNavigate('report', 'lost')} className="hover:text-text transition-colors">Report Lost</button>
        <button onClick={() => onNavigate('report', 'found')} className="hover:text-text transition-colors">Report Found</button>
      </div>
      
      <div className="h-4 w-[1px] bg-border mx-2 hidden md:block"></div>

      {user ? (
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onNavigate('profile')}
            className="text-[11px] font-bold uppercase tracking-widest text-primary hover:text-text transition-colors"
          >
            {user.name}
          </button>
          <button 
            onClick={onLogout}
            className="text-[10px] font-bold uppercase text-text hover:opacity-50 transition-opacity"
          >
            Logout
          </button>
        </div>
      ) : (
        <button 
          onClick={() => onNavigate('login')}
          className="bg-text text-white px-6 py-2 text-[11px] font-bold rounded-full hover:bg-black transition-all active:scale-95"
        >
          Sign In
        </button>
      )}
    </div>
  </nav>
);

const ItemCard: React.FC<{ item: LostFoundItem; index: number }> = ({ item, index }) => (
  <div className={`p-8 bg-white border ${item.isRecovered ? 'border-green-500/30' : 'border-border/60'} flex flex-col h-full rounded-2xl relative transition-all hover:border-text group`}>
    {item.isRecovered && (
      <div className="absolute top-0 right-0 bg-[#22C55E] text-white text-[9px] font-black px-4 py-1.5 uppercase tracking-widest rounded-bl-xl z-10">
        RETURNED
      </div>
    )}
    
    <div className="flex items-center space-x-2 mb-6">
      <div className={`w-2 h-2 rounded-full ${item.isRecovered ? 'bg-blue-500' : 'bg-red-400'}`}></div>
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
        Case #{index + 1} • {item.status}
      </span>
    </div>

    <h3 className="font-sans text-2xl font-bold tracking-tight text-text mb-6">{item.title}</h3>
    
    <div className="space-y-4 mb-8 flex-grow">
      <div className="flex items-start">
        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted w-24 mt-1">Location</span>
        <span className="text-xs font-semibold text-text">{item.location}</span>
      </div>
      <div className="flex items-start">
        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted w-24 mt-1">Category</span>
        <span className="text-xs font-semibold text-text">{item.category}</span>
      </div>
      <p className="text-muted text-sm italic font-light leading-relaxed pt-2">
        "{item.description}"
      </p>
    </div>

    <div className="pt-6 border-t border-border/40 flex justify-between items-end">
      <span className="text-[10px] font-semibold text-muted">{item.date}</span>
      <button className="text-[10px] font-black uppercase tracking-[0.2em] text-text hover:text-primary transition-colors flex items-center">
        View Report <span className="ml-2">→</span>
      </button>
    </div>
  </div>
);

// --- View Components ---

const LandingView: React.FC<{ onNavigate: (view: ViewState, ctx?: ItemStatus) => void }> = ({ onNavigate }) => (
  <div className="relative pt-24 overflow-hidden">
    <MarqueeTicker />

    <section className="min-h-[70vh] flex flex-col lg:flex-row items-center justify-between px-8 lg:px-24 max-w-[1400px] mx-auto gap-12 py-12">
      <div className="lg:w-1/2 space-y-10 animate-reveal text-left">
        <h1 className="text-6xl lg:text-[110px] font-bold leading-[0.9] tracking-tighter text-gradient">
          Intelligence <br/> <span className="text-muted font-light">that connects.</span>
        </h1>
        
        <p className="text-xl text-muted max-w-lg font-light leading-relaxed">
          Lostings AI orchestrates your recovery journey through a high-fidelity matching neural network.
        </p>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-8 pt-4">
          <button 
            onClick={() => onNavigate('report', 'lost')}
            className="w-full sm:w-auto bg-text text-white px-10 py-5 font-bold text-xs tracking-[0.2em] uppercase rounded-full hover:shadow-2xl hover:scale-105 transition-all active:scale-95"
          >
            Report Lost
          </button>
          <button 
            onClick={() => onNavigate('report', 'found')}
            className="w-full sm:w-auto border-2 border-text px-10 py-[18px] font-bold text-xs tracking-[0.2em] uppercase rounded-full hover:bg-text hover:text-white transition-all active:scale-95"
          >
            Report Found
          </button>
        </div>
      </div>

      <div className="lg:w-1/2 w-full animate-reveal reveal-delay-2 flex justify-center lg:justify-end">
        <Neural3DVisual />
      </div>
    </section>

    <section className="bg-surface py-16 px-8 text-center border-y border-border/30">
      <div className="max-w-4xl mx-auto space-y-6 animate-reveal reveal-delay-3">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-text leading-tight">
          Reclaiming your world, <br/> <span className="text-muted font-light italic">one connection at a time.</span>
        </h2>
        <p className="text-muted text-lg max-w-2xl mx-auto font-light leading-relaxed">
          We've built a protocol that understands the weight of what we lose. Every item has a signature, every report has a destination.
        </p>
        <div className="flex justify-center pt-2">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="text-text font-bold text-sm underline underline-offset-8 hover:opacity-60 transition-opacity"
          >
            Explore the Network →
          </button>
        </div>
      </div>
    </section>

    <ProtocolSection />

    <section className="py-16 px-8 lg:px-24 max-w-[1400px] mx-auto">
      <div className="mb-10 space-y-4">
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Scalability</span>
        <h2 className="text-5xl font-bold tracking-tight">Ecosystem Wide.</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {INDUSTRIES.map((industry) => (
          <div key={industry.id} className="p-8 bg-white border border-border/40 hover:border-text transition-all group flex flex-col items-center justify-center rounded-[2rem] cursor-pointer">
            <span className="text-5xl mb-6 group-hover:-translate-y-2 transition-transform duration-500">{industry.icon}</span>
            <span className="text-[9px] font-black uppercase tracking-widest text-center text-muted group-hover:text-text">{industry.name}</span>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const AuthView: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', code: '', confirmCode: '', stationName: '' });
  const [error, setError] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);

  // Validation functions
  const validateEmail = (email: string): string | null => {
    if (!email || email.trim() === '') {
      return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address';
    }
    return null;
  };

  const validatePassword = (password: string): string | null => {
    if (!password || password.trim() === '') {
      return 'Password is required';
    }
    if (password.length < 8) {
      return 'Password must be at least 8 characters long';
    }
    return null;
  };

  const validateStationName = (name: string): string | null => {
    if (!name || name.trim() === '') {
      return 'Station name is required';
    }
    if (name.trim().length < 3) {
      return 'Station name must be at least 3 characters long';
    }
    return null;
  };

  const validateForm = (): string | null => {
    // Validate email
    const emailError = validateEmail(formData.email);
    if (emailError) return emailError;

    // Validate password
    const passwordError = validatePassword(formData.code);
    if (passwordError) return passwordError;

    // For registration, validate station name and password confirmation
    if (isRegister) {
      const stationNameError = validateStationName(formData.stationName);
      if (stationNameError) return stationNameError;

      if (formData.code !== formData.confirmCode) {
        return 'Passwords do not match';
      }
    }

    return null;
  };

  const handleAuthenticate = () => {
    const validationError = validateForm();
    
    if (validationError) {
      setError(validationError);
      setShowError(true);
      // Auto-hide error after 5 seconds
      setTimeout(() => {
        setShowError(false);
      }, 5000);
      return; // Prevent login
    }

    // Clear any previous errors
    setError(null);
    setShowError(false);

    // Proceed with login
    onLogin({ 
      email: formData.email, 
      name: formData.stationName || formData.email.split('@')[0].toUpperCase(),
      stationName: formData.stationName || formData.email.split('@')[0].toUpperCase()
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-8 pt-20 pb-20 relative">
      {/* Error Notification - Bottom Right */}
      {showError && error && (
        <div className="fixed bottom-8 right-8 bg-red-500 text-white px-6 py-4 rounded-sm shadow-2xl z-50 animate-reveal max-w-sm border border-red-600">
          <div className="flex items-center space-x-3">
            <div className="text-xl">⚠️</div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] mb-1">Validation Error</p>
              <p className="text-sm font-semibold">{error}</p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-xl w-full p-16 bg-white border border-border/40 rounded-sm animate-reveal">
        <div className="mb-16 text-center">
          <h2 className="font-serif text-5xl text-text mb-4">
            {isRegister ? 'Register Station' : 'Welcome Back'}
          </h2>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted">
            {isRegister ? 'Create New Account' : 'Secure Portal for Lost Reports'}
          </p>
        </div>
        
        <div className="space-y-10">
          {isRegister && (
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted ml-1">Station Name</label>
              <input 
                className="w-full bg-surface border border-border/40 px-6 py-5 text-sm rounded-sm focus:outline-none focus:border-text transition-all"
                placeholder="Enter station name"
                value={formData.stationName}
                onChange={(e) => setFormData({...formData, stationName: e.target.value})}
              />
            </div>
          )}
          
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted ml-1">Identification (Email)</label>
            <input 
              className="w-full bg-surface border border-border/40 px-6 py-5 text-sm rounded-sm focus:outline-none focus:border-text transition-all"
              placeholder="operator@lostings.ai"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted ml-1">Secure Access Code</label>
            <input 
              type="password"
              className="w-full bg-surface border border-border/40 px-6 py-5 text-sm rounded-sm focus:outline-none focus:border-text transition-all"
              placeholder="••••••••"
              value={formData.code}
              onChange={(e) => setFormData({...formData, code: e.target.value})}
            />
          </div>

          {isRegister && (
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted ml-1">Confirm Access Code</label>
              <input 
                type="password"
                className="w-full bg-surface border border-border/40 px-6 py-5 text-sm rounded-sm focus:outline-none focus:border-text transition-all"
                placeholder="••••••••"
                value={formData.confirmCode}
                onChange={(e) => setFormData({...formData, confirmCode: e.target.value})}
              />
            </div>
          )}

          <button 
            onClick={handleAuthenticate}
            className="w-full bg-text text-white py-6 font-bold text-xs tracking-[0.4em] uppercase rounded-sm hover:bg-black transition-all mt-4"
          >
            {isRegister ? 'Create Station' : 'Authenticate'}
          </button>
          
          <div className="text-center pt-8 text-[10px] font-bold uppercase tracking-widest text-muted">
            {isRegister ? 'ALREADY HAVE AN ACCOUNT?' : 'NO ACCOUNT?'} {' '}
            <button 
              onClick={() => {
                setIsRegister(!isRegister);
                setError(null);
                setShowError(false);
                setFormData({ name: '', email: '', code: '', confirmCode: '', stationName: '' });
              }}
              className="text-text font-black underline underline-offset-4 decoration-primary hover:opacity-70 transition-all"
            >
              {isRegister ? 'Login' : 'Register Station'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileView: React.FC<{ user: User | null; onBack: () => void }> = ({ user, onBack }) => {
  if (!user) return null;
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-8 pt-20 pb-20">
      <div className="max-w-xl w-full p-16 bg-white border border-border/40 rounded-sm animate-reveal">
        <div className="mb-16 text-center">
          <h2 className="font-serif text-5xl text-text mb-4">Account Details</h2>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted">Your Station Profile</p>
        </div>
        
        <div className="space-y-10">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted ml-1">Station Name</label>
            <div className="w-full bg-surface border border-border/40 px-6 py-5 text-sm rounded-sm text-text font-medium">
              {user.stationName || user.name}
            </div>
          </div>
          
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted ml-1">Identification (Email)</label>
            <div className="w-full bg-surface border border-border/40 px-6 py-5 text-sm rounded-sm text-text font-medium">
              {user.email}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted ml-1">Secure Access Code</label>
            <div className="w-full bg-surface border border-border/40 px-6 py-5 text-sm rounded-sm text-muted font-medium">
              ••••••••
            </div>
            <p className="text-[9px] text-muted uppercase tracking-[0.2em] ml-1">Password is hidden for security</p>
          </div>

          <button 
            onClick={onBack}
            className="w-full border border-border/60 text-text py-6 font-bold text-xs tracking-[0.4em] uppercase rounded-sm hover:border-text transition-all mt-4"
          >
            Back to Explorer
          </button>
        </div>
      </div>
    </div>
  );
};

const DashboardView: React.FC<{ items: LostFoundItem[] }> = ({ items }) => {
  // Filter to show only successful/returned items
  const successfulItems = items.filter(item => item.isRecovered === true);

  return (
    <div className="max-w-[1400px] mx-auto py-32 px-8 lg:px-24 animate-reveal page-transition">
      <div className="mb-16">
        <div className="space-y-4">
          <h2 className="font-serif text-7xl text-text">Item Explorer</h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="py-16 px-8 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold text-text mb-2">
              25,356+
            </div>
            <div className="text-sm font-semibold text-muted uppercase tracking-wider">
              Successful Returns
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold text-text mb-2">
              14,200+
            </div>
            <div className="text-sm font-semibold text-muted uppercase tracking-wider">
              Verified Users
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold text-text mb-2">
              97%
            </div>
            <div className="text-sm font-semibold text-muted uppercase tracking-wider">
              Accuracy rate
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold text-text mb-2">
              98.5%
            </div>
            <div className="text-sm font-semibold text-muted uppercase tracking-wider">
              Happy Owners
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {successfulItems.map((item, idx) => (
          <ItemCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </div>
  );
};

const ReportView: React.FC<{ 
  status: ItemStatus; 
  user: User | null; 
  onLoginRequest: () => void;
  onSubmit: (item: Partial<LostFoundItem>) => void;
}> = ({ status, user, onLoginRequest, onSubmit }) => {
  const [formData, setFormData] = useState({ title: '', description: '', location: '', category: 'Electronics' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-6xl mx-auto py-32 px-8 lg:px-24 animate-reveal">
      <div className="mb-16">
        <h2 className="font-serif text-8xl text-text leading-tight">
          Initiate <br/><span className="italic">{status} Report</span>
        </h2>
        <div className="w-40 h-1 bg-primary mt-6 mb-12"></div>
        <p className="text-muted text-lg font-light max-w-xl">
          Our neural network requires precise parameters for optimal matching efficiency.
        </p>
      </div>

      {!user && (
        <div className="mb-12 p-8 bg-[#FFFBF0] border border-primary/20 rounded-sm">
          <p className="text-xs font-bold text-primary">
            Authentication Required: <span className="font-normal opacity-80">You must be logged in to post reports to the explorer.</span>
          </p>
        </div>
      )}

      <div className="bg-white border border-border/40 p-16 space-y-16">
        <div className="space-y-4">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">Item Designation</label>
          <input 
            className="w-full bg-surface border border-border/40 px-8 py-5 text-sm focus:outline-none focus:border-text transition-all"
            placeholder="Ex: Space Grey MacBook Pro M2"
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">Coordinates / Area</label>
            <input 
              className="w-full bg-surface border border-border/40 px-8 py-5 text-sm focus:outline-none focus:border-text transition-all"
              placeholder="Ex: Zone B, Terminal 2"
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">Neural Classification</label>
            <select 
              className="w-full bg-surface border border-border/40 px-8 py-5 text-sm focus:outline-none focus:border-text transition-all appearance-none"
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Accessories</option>
              <option>Documents</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">Detailed Specifications</label>
          <textarea 
            rows={5}
            className="w-full bg-surface border border-border/40 px-8 py-5 text-sm focus:outline-none focus:border-text transition-all"
            placeholder="Unique identifiers, serial numbers, specific wear and tear..."
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          ></textarea>
        </div>

        <div className="space-y-8">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">Upload Image</label>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />
          <div 
            onClick={triggerFileUpload}
            className="w-full aspect-[4/1] border-2 border-dashed border-border/60 flex flex-col items-center justify-center space-y-4 cursor-pointer hover:border-text transition-all"
          >
             {selectedFile ? (
               <div className="flex flex-col items-center space-y-2">
                 <div className="w-12 h-10 border border-primary flex items-center justify-center bg-primary/10">
                    <div className="w-4 h-4 bg-primary rounded-full"></div>
                 </div>
                 <span className="text-xs font-bold text-text truncate max-w-md">{selectedFile.name}</span>
                 <span className="text-[10px] text-primary uppercase font-bold tracking-widest">Change File</span>
               </div>
             ) : (
               <>
                 <div className="w-12 h-10 border border-border flex items-center justify-center">
                    <div className="w-4 h-4 bg-muted/20 rounded-full"></div>
                 </div>
                 <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                   <span className="text-primary underline cursor-pointer">Click to upload</span> or drag and drop
                 </div>
                 <p className="text-[9px] text-muted/60 tracking-widest">PNG, JPG, GIF UP TO 10MB</p>
               </>
             )}
          </div>
        </div>

        <button 
          onClick={() => {
            if (!user) {
              onLoginRequest();
            } else {
              onSubmit({ ...formData, status });
            }
          }}
          className="w-full bg-text text-white py-7 font-bold text-xs tracking-[0.5em] uppercase rounded-sm hover:bg-black transition-all shadow-lg active:scale-[0.99]"
        >
          {user ? 'Finalize Entry' : 'Login Required to Submit'}
        </button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [context, setContext] = useState<ItemStatus | undefined>();
  const [items, setItems] = useState<LostFoundItem[]>(MOCK_ITEMS);

  const handleNavigate = (v: ViewState, ctx?: ItemStatus) => {
    setContext(ctx);
    setView(v);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (u: User) => {
    setUser(u);
    if (context) {
      setView('report');
    } else {
      setView('dashboard');
    }
  };

  const handleReportSubmit = (newItem: Partial<LostFoundItem>) => {
    const fullItem: LostFoundItem = {
      id: Math.random().toString(36).substr(2, 6),
      title: newItem.title || 'Unidentified Asset',
      description: newItem.description || '',
      location: newItem.location || 'Undisclosed Area',
      category: newItem.category || 'Standard',
      date: new Date().toLocaleDateString('en-CA'),
      status: newItem.status || 'lost',
      isRecovered: false,
      reporterName: user?.name || 'NODE-SYS',
    };
    setItems([fullItem, ...items]);
    setView('dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/30 selection:text-text bg-white">
      <Navbar onNavigate={handleNavigate} user={user} onLogout={() => setUser(null)} />
      
      <main className="flex-grow">
        <div className="page-transition">
          {view === 'landing' && <LandingView onNavigate={handleNavigate} />}
          {view === 'login' && <AuthView onLogin={handleLogin} />}
          {view === 'profile' && <ProfileView user={user} onBack={() => setView('dashboard')} />}
          {view === 'report' && (
            <ReportView 
              status={context || 'lost'} 
              user={user} 
              onLoginRequest={() => setView('login')}
              onSubmit={handleReportSubmit} 
            />
          )}
          {view === 'dashboard' && <DashboardView items={items} />}
        </div>
      </main>

      {view !== 'dashboard' && (
      <footer className="bg-text text-white py-40 px-8 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-24">
          <div className="md:col-span-2 space-y-12 text-left">
            <div className="flex items-center space-x-3">
              <div className="bg-primary text-text w-12 h-12 flex items-center justify-center rounded-2xl font-bold text-2xl">L</div>
              <span className="font-bold text-3xl tracking-tighter">LOST&FOUND AI</span>
            </div>
            <p className="text-muted max-w-md text-lg leading-relaxed font-light">
              Reimaging the world of item recovery through neural connectivity and premium design logic.
            </p>
          </div>
          <div className="space-y-10 text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Intelligence</h4>
            <ul className="space-y-6 text-[11px] font-bold uppercase tracking-[0.3em] text-muted">
              <li>Neural Logic</li>
              <li>Accuracy Index</li>
              <li>Vector Flow</li>
            </ul>
          </div>
          <div className="space-y-10 text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Platform</h4>
            <ul className="space-y-6 text-[11px] font-bold uppercase tracking-[0.3em] text-muted">
              <li>Protocol v5.0</li>
              <li>Global Hubs</li>
              <li>Enterprise</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-40 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[9px] font-bold uppercase tracking-[0.4em] text-muted gap-8">
          <span>&copy; MMXXIV LOST&FOUND AI. CORE SYSTEMS NOMINAL.</span>
        </div>
      </footer>
      )}
    </div>
  );
}
