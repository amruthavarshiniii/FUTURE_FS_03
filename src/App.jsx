import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { supabase } from './lib/supabase';
import { 
  Dumbbell, 
  Target, 
  Lock,
  ArrowRight,
  TrendingUp,
  Activity
} from 'lucide-react';
import AdminDashboard from './components/AdminDashboard';
import heroBg from './assets/hero-bg.png';

const App = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminAuthError, setAdminAuthError] = useState('');
  const [formStatus, setFormStatus] = useState({ loading: false, success: false, error: null });
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    plan_type: 'Pro'
  });

  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const handleApply = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: false, error: null });
    
    try {
      const { data, error } = await supabase
        .from('memberships')
        .insert([formData]);

      if (error) throw error;
      
      setFormStatus({ loading: false, success: true, error: null });
      setFormData({ full_name: '', email: '', phone: '', plan_type: 'Pro' });
      setTimeout(() => setFormStatus(prev => ({ ...prev, success: false })), 5000);
    } catch (error) {
      setFormStatus({ loading: false, success: false, error: error.message });
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminAuthError('');
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: adminEmail,
        password: adminPassword,
      });

      if (error) throw error;
      
      if (data.session) {
        setIsAdmin(true);
        setShowAdminLogin(false);
        setAdminPassword('');
        setAdminEmail('');
      }
    } catch (error) {
      setAdminAuthError(error.message);
    }
  };

  if (isAdmin) {
    return <AdminDashboard onBack={() => setIsAdmin(false)} />;
  }

  return (
    <>
      <div className="global-bg" />
      
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-brand">
          <div className="nav-logo-icon">
            <Dumbbell size={20} color="white" />
          </div>
          <span className="nav-brand-text">
            TITAN <span>GRIT</span>
          </span>
        </div>
        
        <div className="nav-links">
          <a href="#home" className="nav-link">HOME</a>
          <a href="#facilities" className="nav-link">FACILITIES</a>
          <a href="#membership" className="nav-link">MEMBERSHIP</a>
          <button 
            onClick={() => setShowAdminLogin(true)}
            className="nav-btn-admin"
          >
            <Lock size={16} />
          </button>
          <a href="#membership" className="btn btn-red btn-sm">JOIN THE CLUB</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <motion.div 
          style={{ opacity, scale }}
          className="hero-bg"
        >
          <img 
            src={heroBg} 
            alt="Gym background" 
          />
          <div className="hero-overlay" />
          <div className="hero-glow" />
        </motion.div>

        <div className="wrapper hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">
              ESTABLISHED 2026 • ELITE STATUS
            </span>
            <h1 className="hero-title">
              LIMITS ARE <br/>
              <span className="highlight">ILLUSIONS.</span>
            </h1>
            <p className="hero-subtitle">
              Experience the pinnacle of physical architecture. Our sanctuary features bespoke engineering, master coaches, and a culture of absolute mastery.
            </p>
            <div className="hero-actions">
              <a href="#membership" className="btn btn-red">
                START YOUR EVOLUTION <ArrowRight size={18} />
              </a>
              <button className="btn btn-ghost">
                VIRTUAL TOUR
              </button>
            </div>
            
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-value">2.4K+</span>
                <span className="hero-stat-label">ACTIVE ELITES</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">45</span>
                <span className="hero-stat-label">EXPERT COACHES</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Facilities / Why Us */}
      <section id="facilities" className="section">
        <div className="wrapper">
          <div className="section-header">
            <span className="section-tag">THE ARCHITECTURE</span>
            <h2 className="section-title">
              ARCHITECTED <br/>FOR VICTORY
            </h2>
            <p className="section-subtitle">
              We've combined industrial aesthetics with biometric science to create an environment that triggers peak human performance. Every detail is intentional.
            </p>
          </div>

          <div className="features-grid">
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }} className="feature-card animate-fade-up delay-1">
              <div className="feature-icon">
                <Activity size={24} />
              </div>
              <h3 className="feature-title">Biometric Labs</h3>
              <p className="feature-desc">Real-time performance tracking and metabolic analysis for every session.</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }} className="feature-card animate-fade-up delay-2">
              <div className="feature-icon">
                <Target size={24} />
              </div>
              <h3 className="feature-title">Mastery Coaching</h3>
              <p className="feature-desc">1-on-1 architecture of your physique by world champion athletes.</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }} className="feature-card animate-fade-up delay-3">
              <div className="feature-icon">
                <TrendingUp size={24} />
              </div>
              <h3 className="feature-title">Hyper-Recovery</h3>
              <p className="feature-desc">Cryotherapy, infrared saunas, and compression technology for instant reset.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Form Overhaul */}
      <section id="membership" className="membership-section">
        <div className="wrapper">
          <div className="membership-grid">
            <div>
              <span className="section-tag">JOIN THE RANKS</span>
              <h2 className="section-title">
                CLAIM YOUR <br/>
                <span style={{ color: "var(--red)" }}>DOMINION.</span>
              </h2>
              
              <div className="membership-perks">
                <div className="perk">
                  <div className="perk-dot"></div>
                  <span>24/7 Access to all Elite Facilities</span>
                </div>
                <div className="perk">
                  <div className="perk-dot"></div>
                  <span>Complimentary Biometric Assessment</span>
                </div>
                <div className="perk">
                  <div className="perk-dot"></div>
                  <span>Priority access to Master Classes</span>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="form-card"
            >
              <h3>RESERVE YOUR SPOT</h3>
              <p className="form-sub">Enter your details to initiate the screening process.</p>
              
              <form onSubmit={handleApply}>
                <div className="form-fields-stack">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Identity</label>
                      <input 
                        type="text" 
                        className="form-input"
                        placeholder="e.g. MARCUS AURELIUS" 
                        required
                        value={formData.full_name}
                        onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Digital Contact</label>
                      <input 
                        type="email" 
                        className="form-input"
                        placeholder="marcus@empire.com" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Mobile Frequency</label>
                    <input 
                      type="tel" 
                      className="form-input"
                      placeholder="+1 (555) TITAN-00" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Tier Selection</label>
                    <select 
                      className="form-input"
                      value={formData.plan_type}
                      onChange={(e) => setFormData({...formData, plan_type: e.target.value})}
                    >
                      <option value="Basic">Foundation - ₹3,999/mo</option>
                      <option value="Pro">Evolved - ₹7,999/mo (Peak Value)</option>
                      <option value="Elite">Apex - ₹15,999/mo</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus.loading}
                  className="form-submit"
                >
                  {formStatus.loading ? 'INITIATING...' : 'SECURE YOUR SPOT'}
                </button>

                <AnimatePresence>
                  {formStatus.success && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="form-msg-success"
                    >
                      SUCCESS. WE WILL INITIATE CONTACT.
                    </motion.div>
                  )}
                  {formStatus.error && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="form-msg-error"
                    >
                      ERROR: {formStatus.error.toUpperCase()}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="wrapper">
          <div className="footer-inner">
            <div className="nav-brand">
              <div className="nav-logo-icon">
                <Dumbbell size={20} color="white" />
              </div>
              <span className="nav-brand-text">
                TITAN <span style={{ color: 'var(--red)' }}>GRIT</span>
              </span>
            </div>
            <p className="footer-copy">
              © 2026 ARCHITECTED FOR PEAK PERFORMANCE. NO EXCUSES.
            </p>
          </div>
        </div>
      </footer>

      {/* Admin Login Modal Overhaul */}
      <AnimatePresence>
        {showAdminLogin && (
          <div className="modal-overlay" onClick={() => setShowAdminLogin(false)}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="modal-card"
              onClick={e => e.stopPropagation()}
            >
              <button type="button" className="modal-close" onClick={() => setShowAdminLogin(false)}>✕</button>
              <div className="modal-icon">
                <Lock size={32} />
              </div>
              <h3 className="modal-title">COMMAND CENTER</h3>
              <p className="modal-sub">Admin Authorization Required</p>
              
              <form onSubmit={handleAdminLogin}>
                <div className="form-fields-stack">
                  <div className="form-group">
                    <label className="form-label">Admin Identity</label>
                    <input 
                      type="email" 
                      autoFocus
                      placeholder="admin@empire.com" 
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="form-input"
                      style={{ textAlign: 'center' }}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Master Key</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="form-input"
                      style={{ textAlign: 'center', letterSpacing: '0.5em' }}
                    />
                  </div>
                </div>
                {adminAuthError && (
                  <div className="form-msg-error" style={{ marginBottom: '16px', marginTop: 0 }}>
                    {adminAuthError.toUpperCase()}
                  </div>
                )}
                <button type="submit" className="form-submit">
                  AUTHORIZE SESSION
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;
