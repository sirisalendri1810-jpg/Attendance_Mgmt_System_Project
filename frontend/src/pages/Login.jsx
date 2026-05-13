import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { QrCode, Mail, Lock, Loader2, ArrowRight, Users, BookOpen, ShieldCheck } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Login = () => {
  const [activeRole, setActiveRole] = useState('Student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user, error } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return <Navigate to={`/${user.role.toLowerCase()}-dashboard`} replace />;
  }

  const handleRoleChange = (role) => {
    setActiveRole(role);
    setEmail('');
    setPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const success = await login(email, password);
      if (success) {
        // Wait a moment for state update, then navigate
        setTimeout(() => {
          const userString = localStorage.getItem('user');
          const currentUser = userString ? JSON.parse(userString) : null;
          if (currentUser && currentUser.role) {
            const dashboardPath = `/${currentUser.role.toLowerCase()}-dashboard`;
            console.log('🔄 Redirecting to:', dashboardPath);
            navigate(dashboardPath, { replace: true });
          } else {
            console.error('❌ No user role found after login');
          }
        }, 100);
      }
    } catch (err) {
      console.error('Login submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRoleTheme = () => {
    switch(activeRole) {
      case 'Faculty': return { color: 'teal', icon: BookOpen, label: 'Faculty Access' };
      case 'Admin': return { color: 'blue', icon: ShieldCheck, label: 'Admin Portal' };
      default: return { color: 'emerald', icon: Users, label: 'Student Login' };
    }
  };

  const themeConfig = getRoleTheme();

  return (
    <div className="min-h-screen grid place-items-center p-6 relative bg-[var(--bg-color)] overflow-hidden">
      
      {/* Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="scanova-bg"></div>
        <div className={`scanova-blob w-[400px] h-[400px] bg-${themeConfig.color}-500/10 -top-20 -left-20 transition-all duration-1000`}></div>
        <div className={`scanova-blob w-[400px] h-[400px] bg-${themeConfig.color}-500/10 -bottom-20 -right-20 transition-all duration-1000`}></div>
      </div>

      <div className="w-full max-w-md animate-in fade-in zoom-in duration-500 relative z-10">
        <div className="text-center mb-10">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${themeConfig.color}-600 to-${themeConfig.color}-400 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-${themeConfig.color}-500/20 transition-all duration-500`}>
            <QrCode className="text-white w-8 h-8" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2">
            SCANOVA Portal
          </h1>
          <p className="text-gray-400 font-medium">Precision Attendance Management System</p>
        </div>

        {/* Role Selection Tabs */}
        <div className="flex p-1.5 bg-black/20 backdrop-blur-xl rounded-2xl border border-white/5 mb-6 overflow-hidden">
          {['Student', 'Faculty', 'Admin'].map((role) => {
            const isActive = activeRole === role;
            return (
              <button
                key={role}
                onClick={() => handleRoleChange(role)}
                className={`relative flex-1 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 rounded-xl flex items-center justify-center gap-2 ${
                  isActive ? `text-white bg-${themeConfig.color}-500/20 shadow-lg shadow-white/5` : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {isActive && <div className={`absolute inset-0 bg-${themeConfig.color}-500/10 animate-pulse`}></div>}
                <span className="relative z-10">{role}</span>
              </button>
            )
          })}
        </div>

        <div className="glass-card p-1 relative overflow-hidden group mb-10 transition-all duration-500 border-white/5">
          <div className={`absolute -inset-1 bg-gradient-to-r from-${themeConfig.color}-500/20 to-teal-500/20 rounded-[1.25rem] blur opacity-30 transition-all duration-500`}></div>
          
          <div className="bg-[var(--glass-bg)] p-7 rounded-[1.1rem] relative z-10">
            <div className="mb-6 flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-${themeConfig.color}-500/10 flex items-center justify-center transition-all duration-500`}>
                     <themeConfig.icon size={16} className={`text-${themeConfig.color}-400`} />
                  </div>
                  <h2 className="text-sm font-black uppercase tracking-widest text-white">{themeConfig.label}</h2>
               </div>
               <div className="text-[10px] font-mono text-gray-500">v1.0.4</div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className={`text-[10px] font-black uppercase tracking-widest text-${themeConfig.color}-400 ml-1 transition-all duration-500`}>Identity</label>
                <div className="relative group/input">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-${themeConfig.color}-400 transition-colors`} size={16} />
                  <input
                    type="email"
                    placeholder={`${activeRole.toLowerCase()}@aura.com`}
                    className="w-full h-12 bg-black/5 dark:bg-black/20 border border-white/5 dark:border-white/10 rounded-xl pl-12 pr-4 text-[var(--text-color)] placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-all text-sm font-medium"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className={`text-[10px] font-black uppercase tracking-widest text-${themeConfig.color}-400 ml-1 transition-all duration-500`}>Access Key</label>
                <div className="relative group/input">
                  <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-${themeConfig.color}-400 transition-colors`} size={16} />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full h-12 bg-black/5 dark:bg-black/20 border border-white/5 dark:border-white/10 rounded-xl pl-12 pr-4 text-[var(--text-color)] placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-all text-sm font-medium"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-[10px] font-black uppercase tracking-wider animate-in fade-in slide-in-from-top-2">
                  ⚠️ {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full h-12 bg-gradient-to-r from-${themeConfig.color}-600 to-${themeConfig.color}-400 text-white rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-${themeConfig.color}-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2 group text-xs`}
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <>Verify Identity <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>}
              </button>
            </form>
          </div>
        </div>

        <div className="text-center space-y-4">
           <button 
             onClick={() => navigate('/')} 
             className="text-[10px] font-black text-gray-500 hover:text-emerald-400 transition-colors uppercase tracking-[0.2em] flex items-center justify-center gap-2 mx-auto"
           >
             ← Return to Landing
           </button>
           <p className="text-[9px] text-gray-600 font-medium max-w-xs mx-auto opacity-60">
             Smart Attendance System v1.0. Hosted on secure campus networks.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
