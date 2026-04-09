import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { supabase } from '../lib/supabase';
import {
  Dumbbell,
  Zap,
  Target,
  ShieldCheck,
  Lock,
  ArrowRight,
  TrendingUp,
  Activity,
  Award,
  ChevronRight
} from 'lucide-react';
import heroBg from '../assets/hero-bg.png';

const Home = ({ onAdminClick }) => {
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
      const { error } = await supabase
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

  return (
    <div>
      {/* Hero Section */}
      <section id="home" className="hero">
        <motion.div style={{ opacity, scale }} className="hero-bg">
          <img src={heroBg} alt="Gym background" />
          <div className="hero-overlay" />
          <div className="hero-glow" />
        </motion.div>

        <div className="wrapper hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">ESTABLISHED 2026 • ELITE STATUS</span>
            <h1 className="hero-title">
              LIMITS ARE
              <span className="highlight">ILLUSIONS.</span>
            </h1>
            <p className="hero-subtitle">
              Experience the pinnacle of physical architecture. Our sanctuary features bespoke
              engineering, master coaches, and a culture of absolute mastery.
            </p>
            <div className="hero-actions">
              <a href="#membership" className="btn btn-red">
                START YOUR EVOLUTION <ArrowRight size={18} style={{ marginLeft: 8 }} />
              </a>
              <button className="btn btn-ghost">VIRTUAL TOUR</button>
            </div>

            <div className="hero-stats">
              {[
                { label: 'ACTIVE ELITES', value: '2.4K+' },
                { label: 'EXPERT COACHES', value: '45' },
                { label: 'YEARS LEGACY', value: '8+' }
              ].map((stat, i) => (
                <div key={i} className="hero-stat">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="section">
        <div className="wrapper">
          <div className="section-header">
            <span className="section-tag">OUR FACILITIES</span>
            <h2 className="section-title">
              ARCHITECTED<br />FOR VICTORY
            </h2>
            <p className="section-subtitle">
              We've combined industrial aesthetics with biometric science to create an environment
              that triggers peak human performance. Every detail is intentional.
            </p>
          </div>

          <div className="features-grid">
            {[
              {
                icon: <Activity />,
                title: 'Biometric Labs',
                desc: 'Real-time performance tracking and metabolic analysis for every session.'
              },
              {
                icon: <Target />,
                title: 'Mastery Coaching',
                desc: '1-on-1 architecture of your physique by world champion athletes.'
              },
              {
                icon: <TrendingUp />,
                title: 'Hyper-Recovery',
                desc: 'Cryotherapy, infrared saunas, and compression technology for instant reset.'
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="feature-card"
              >
                <div className="feature-icon">
                  {React.cloneElement(feature.icon, { size: 26 })}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="membership-section">
        <div className="wrapper">
          <div className="membership-grid">
            {/* Left col */}
            <div>
              <span className="section-tag">MEMBERSHIP</span>
              <h2 className="section-title" style={{ marginBottom: 24 }}>
                CLAIM YOUR<br />DOMINION.
              </h2>

              <div className="membership-perks">
                {[
                  { icon: <ShieldCheck size={18} />, text: '24/7 Access to all Elite Facilities' },
                  { icon: <Award size={18} />, text: 'Complimentary Biometric Assessment' },
                  { icon: <Zap size={18} />, text: 'Priority Access to Master Classes' }
                ].map((item, i) => (
                  <div key={i} className="perk">
                    <span className="perk-dot" />
                    <span style={{ color: 'var(--red)', flexShrink: 0 }}>{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="feature-card" style={{ display: 'inline-block', padding: '28px 32px' }}>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: 'var(--red)', textTransform: 'uppercase', marginBottom: 12 }}>
                  Current Elite Members
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ display: 'flex', marginRight: 4 }}>
                    {[1, 2, 3, 4].map(n => (
                      <div key={n} style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: 'var(--dark-3)', border: '2px solid var(--dark)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700, color: 'var(--red)',
                        marginLeft: n > 1 ? -10 : 0
                      }}>P{n}</div>
                    ))}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>+2,481 Joiners This Month</span>
                </div>
              </div>
            </div>

            {/* Right col - Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="form-card"
            >
              <h3>SECURE YOUR SPOT</h3>
              <p className="form-sub">Join the elite. Fill in your details below.</p>

              <form onSubmit={handleApply}>
                <div className="form-fields-stack">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Marcus Aurelius"
                        required
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-input"
                        placeholder="marcus@empire.com"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Membership Tier</label>
                    <select
                      className="form-input"
                      value={formData.plan_type}
                      onChange={(e) => setFormData({ ...formData, plan_type: e.target.value })}
                    >
                      <option value="Basic">Foundation — $49/mo</option>
                      <option value="Pro">Evolved — $99/mo (Best Value)</option>
                      <option value="Elite">Apex — $199/mo</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={formStatus.loading}
                  className="form-submit"
                >
                  {formStatus.loading ? 'INITIATING TRANSFORMATION...' : 'SECURE YOUR SPOT'}
                </button>

                <AnimatePresence>
                  {formStatus.success && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="form-msg-success"
                    >
                      ✓ SUCCESS — OUR CONSULTANTS WILL CONTACT YOU SHORTLY.
                    </motion.p>
                  )}
                  {formStatus.error && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="form-msg-error"
                    >
                      ✕ ERROR: {formStatus.error.toUpperCase()}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
