import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Users, 
  Mail, 
  Phone, 
  Calendar, 
  LogOut, 
  ChevronLeft, 
  Search, 
  ArrowUpRight,
  TrendingUp,
  Activity,
  UserPlus
} from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = ({ onBack }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('memberships')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMembers(data || []);
    } catch (error) {
      console.error('Error fetching members:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(m => 
    m.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="dashboard"
    >
      <div className="global-bg" />
      
      <div className="wrapper">
        <div className="dashboard-header">
          <div>
            <button 
              onClick={onBack} 
              className="back-btn"
            >
              <ChevronLeft size={14} /> TERMINATE SESSION
            </button>
            <h1 className="dashboard-title">
              ELITE <span>COMMAND</span>
            </h1>
          </div>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <button 
              onClick={fetchMembers}
              className="btn btn-ghost btn-sm"
            >
              REFRESH DATA
            </button>
            <button 
              onClick={onBack}
              className="btn btn-red btn-sm"
            >
              <LogOut size={14} /> EXIT DASHBOARD
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {[
            { label: 'TOTAL ELITES', value: members.length, icon: <Users />, color: 'var(--red)' },
            { label: 'NEW THIS WEEK', value: '+12', icon: <UserPlus />, color: '#60a5fa' },
            { label: 'ACTIVE RATIO', value: '94%', icon: <TrendingUp />, color: '#4ade80' },
            { label: 'SYS STATUS', value: 'OPTIMAL', icon: <Activity />, color: '#c084fc' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="stat-card"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="stat-icon" style={{ color: stat.color, borderColor: 'currentColor', background: 'transparent' }}>
                  {React.cloneElement(stat.icon, { size: 20 })}
                </div>
                <ArrowUpRight size={16} color="var(--gray)" />
              </div>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Table Section */}
        <div className="table-card">
          <div className="table-head">
            <h3 className="table-head-title">Member Directory</h3>
            <div className="search-input-wrap">
              <Search className="search-icon" size={16} />
              <input 
                type="text" 
                placeholder="SEARCH BY IDENTITY..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Identity</th>
                  <th>Frequency</th>
                  <th>Tier</th>
                  <th>Induction Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5">
                      <div className="loading-row">
                        <Activity className="animate-fade-up delay-1" size={32} color="var(--red)" style={{ margin: '0 auto 16px' }} />
                        SYNCING WITH CENTRAL INTELLIGENCE...
                      </div>
                    </td>
                  </tr>
                ) : filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan="5">
                      <div className="empty-row">NO MATCHING IDENTITIES FOUND</div>
                    </td>
                  </tr>
                ) : (
                  filteredMembers.map((member, i) => (
                    <motion.tr 
                      key={member.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <td>
                        <div className="member-info">
                          <div className="member-avatar">
                            {member.full_name.charAt(0)}
                          </div>
                          <div>
                            <div className="member-name">{member.full_name}</div>
                            <div className="member-uid">UID: {member.id.substring(0,8)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Mail size={12} color="var(--red)" /> {member.email}
                          </span>
                          <span style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gray)' }}>
                            <Phone size={12} /> {member.phone || 'N/A'}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${
                          member.plan_type === 'Elite' ? 'badge-elite' : 
                          member.plan_type === 'Pro' ? 'badge-pro' : 'badge-basic'
                        }`}>
                          {member.plan_type || 'Basic'}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gray)' }}>
                          <Calendar size={12} /> {new Date(member.created_at).toLocaleDateString()}
                        </span>
                      </td>
                      <td>
                        <span className="status-dot">Active</span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
