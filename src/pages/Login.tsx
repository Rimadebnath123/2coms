import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

type AuthView = 'login' | 'signup';
type LoginTab = 'employee' | 'admin';

const FloatingIcon: React.FC<{ icon: string; style: React.CSSProperties }> = ({ icon, style }) => (
  <span
    className="material-symbols-outlined absolute text-white/10 select-none pointer-events-none animate-pulse"
    style={{ fontSize: '3rem', ...style }}
  >
    {icon}
  </span>
);

const Login: React.FC = () => {
  const { login, registerUser } = useApp();
  const [view, setView] = useState<AuthView>('login');
  const [activeTab, setActiveTab] = useState<LoginTab>('employee');

  // Login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Signup fields
  const [name, setName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [role, setRole] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  const switchView = (newView: AuthView) => {
    setError('');
    setSuccess('');
    setView(newView);
  };

  const switchTab = (tab: LoginTab) => {
    setActiveTab(tab);
    setError('');
    setEmail('');
    setPassword('');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 600));

    if (!email) {
      setError('Please enter your corporate email address.');
      setIsLoading(false);
      return;
    }

    const ok = login(email, activeTab === 'admin' ? 'admin' : 'employee');
    if (!ok) {
      setError(
        activeTab === 'admin'
          ? 'Admin credentials not found. Try the Quick Login below.'
          : 'Employee email not recognised. Check your email or use Quick Login.'
      );
    }
    setIsLoading(false);
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 700));

    if (!name || !signupEmail || !department || !role) {
      setError('All fields are required.');
      setIsLoading(false);
      return;
    }

    if (!signupEmail.includes('@')) {
      setError('Please enter a valid corporate email address.');
      setIsLoading(false);
      return;
    }

    registerUser(name, signupEmail, department, role);
    setSuccess('Account created! Logging you in…');
    setIsLoading(false);
  };

  const handleQuickLogin = (emailStr: string, roleType: 'admin' | 'employee') => {
    setIsLoading(true);
    setTimeout(() => {
      login(emailStr, roleType);
      setIsLoading(false);
    }, 400);
  };

  const sampleUsers = [
    {
      name: 'Sarah Jenkins',
      email: 'sarah.jenkins@pulse.com',
      role: 'CEO',
      dept: 'Executive',
      type: 'admin' as const,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx4xAxdIC2hScNKz0NYI501TOD4v7_ME5u1HCoZq5u_4WwMWCCCDMrMrp2keEC1jBDqvI36iVqmH8xq_9XfqbzDR5Wg4Fpa0myLpqR7rOgP0UKDZaW_u5-Q8d3hIrwuBcNG0ZSvCFf2fBW_u4hlYYQa3uLS4OaBWATbPNbW5ua41QQnfED0rUh4I8QDb3v9m19_TmJG1KSLdlF_uLCLkhvQt3Vp9wsikuCDM0gX25pXkCc0J6NgVuqgCbY15sLFA906qMkUkihv4zM',
    },
    {
      name: 'Rohan Verma',
      email: 'rohan.verma@pulse.com',
      role: 'HR Manager',
      dept: 'Human Resources',
      type: 'admin' as const,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDew3oWyDXe79-jiIhRnG4myKINEywp5xrMyUwkoX4DXhUA2ZeH3Q-dgm_NEWZLMphfLq7zXu-eY7TSogAt8yG7O8ttPCie2I_UphsvGLOpEto_kDxRdswSLG_g0KpDYXZodGKer_L1A9HYtVqZyiu0GRb-Fpz2nqytBBqfY3WAFibm2VLA_KkXLL4Fh-QsgwLVJEVrMbkcDM8a73jRPPhLYg7qobNz2frkP5ag24g2sfPS0drjr2VeK92lX0sBYWan2tZTJGtasNbL',
    },
    {
      name: 'Jamie Doe',
      email: 'jamie.doe@pulse.com',
      role: 'Sr. Designer',
      dept: 'Product',
      type: 'employee' as const,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrf8MN3r0R6-6WqqGt69i6RowMf5z191wBG_-pLa3_KaC6KJFSX2YXeNhlucgcuIhoTShYcUhn1OKsFAZKZ9ReivIxMK55l4MH1DQ34wyMFZe6laa_Vdk1zY5WlfxD0PgWMpxC8btwC-pt7Vs6BSLsSOMvhaaL5VUOuu8ku9HMBjL1eRiZ2XHEr8h2Lhan-pqqtfMmOSPvi9ONgSOa05AGicpym3c8gtcUxAIYsupcm5UQ6nbxJoXyVjM-8dzi4bZ_2oEuXrMXZC_i',
    },
    {
      name: 'Alex Rivera',
      email: 'alex.rivera@pulse.com',
      role: 'Ops Lead',
      dept: 'Operations',
      type: 'employee' as const,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeuvsZuDsC8AkTlXyYDL7Xopg_veLNES0nlvtu0Adh5x-eZ45IX33Hvi9dt7MRaF2OfqzgAMN1jwv461KRjio3LurcZHMEjK7pBoMyTtRAYmrp4D0m1oFpHlhWLbhS2HfA4eWsSy6Otlgu_fTTjDtPCd3VEJVQ3DdZXJw8ps_q-pWtXdUDj8TCXWM1BPTRXZ6S6pC_I7tZTxzgY8fW9FVyoR0B6-ueNnCqEmoZFXEkyAcbT6PvynDA6afemikQUxaQYaDaei5sGeJ6',
    },
  ];

  return (
    <div className="min-h-screen w-screen flex items-center justify-center relative overflow-hidden bg-[#0f1117]">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f3e] via-[#0f1117] to-[#0d1f2d]" />

      {/* Glowing orbs */}
      <div className="absolute top-[-20%] left-[-15%] w-[55vw] h-[55vw] rounded-full bg-indigo-600/20 filter blur-[120px] animate-pulse" />
      <div
        className="absolute bottom-[-20%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-violet-600/20 filter blur-[100px] animate-pulse"
        style={{ animationDuration: '7s' }}
      />
      <div
        className="absolute top-[30%] right-[20%] w-[25vw] h-[25vw] rounded-full bg-cyan-500/10 filter blur-[80px] animate-pulse"
        style={{ animationDuration: '5s' }}
      />

      {/* Floating decorative icons */}
      <FloatingIcon icon="star" style={{ top: '8%', left: '5%', animationDelay: '0s' }} />
      <FloatingIcon icon="hub" style={{ top: '20%', left: '12%', animationDelay: '1s', fontSize: '4rem' }} />
      <FloatingIcon icon="people" style={{ top: '70%', left: '6%', animationDelay: '2s' }} />
      <FloatingIcon icon="workspace_premium" style={{ top: '50%', left: '15%', animationDelay: '1.5s' }} />
      <FloatingIcon icon="notifications" style={{ top: '85%', left: '20%', animationDelay: '0.5s' }} />
      <FloatingIcon icon="analytics" style={{ top: '10%', right: '8%', animationDelay: '0.8s', fontSize: '4rem' }} />
      <FloatingIcon icon="campaign" style={{ top: '40%', right: '5%', animationDelay: '2.2s' }} />
      <FloatingIcon icon="emoji_events" style={{ top: '75%', right: '10%', animationDelay: '1.2s' }} />
      <FloatingIcon icon="groups" style={{ top: '90%', right: '25%', animationDelay: '0.3s' }} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Card */}
      <div
        className={`relative z-10 w-full max-w-[900px] mx-4 transition-all duration-700 ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)] border border-white/10">
          {/* ── LEFT PANEL ── */}
          <div className="relative flex flex-col justify-between p-10 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 overflow-hidden">
            {/* Shine overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

            {/* Logo area */}
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
                  <span className="material-symbols-outlined text-white text-2xl">corporate_fare</span>
                </div>
                <div>
                  <h1 className="text-white font-black text-2xl tracking-tight leading-none">Pulse</h1>
                  <p className="text-white/60 text-xs font-medium">Corporate Intranet</p>
                </div>
              </div>

              <div className="space-y-3 mt-10">
                {[
                  { icon: 'shield_lock', text: 'Enterprise-grade SSO security' },
                  { icon: 'hub', text: 'Unified employee experience hub' },
                  { icon: 'analytics', text: 'Real-time engagement insights' },
                  { icon: 'workspace_premium', text: 'Peer recognition & rewards' },
                ].map((item) => (
                  <div
                    key={item.icon}
                    className="flex items-center gap-3 bg-white/10 border border-white/10 rounded-xl px-4 py-3 backdrop-blur-sm"
                  >
                    <span className="material-symbols-outlined text-white/80 text-lg">{item.icon}</span>
                    <span className="text-white/90 text-sm font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="relative z-10 mt-8">
              <p className="text-white/40 text-xs">© 2026 Pulse Systems, Inc.</p>
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="flex flex-col justify-center p-10 bg-[#111827] border-l border-white/5">
            {view === 'login' ? (
              <>
                {/* Tab Switcher — ONLY Employee & Admin */}
                <div className="flex bg-white/5 border border-white/10 p-1 rounded-xl mb-8">
                  {(['employee', 'admin'] as LoginTab[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => switchTab(tab)}
                      className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        activeTab === tab
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                          : 'text-white/40 hover:text-white/70'
                      }`}
                    >
                      <span className="material-symbols-outlined text-base">
                        {tab === 'employee' ? 'badge' : 'admin_panel_settings'}
                      </span>
                      {tab === 'employee' ? 'Employee' : 'Admin'}
                    </button>
                  ))}
                </div>

                {/* Heading */}
                <div className="mb-6">
                  <h2 className="text-white text-2xl font-bold tracking-tight">
                    {activeTab === 'employee' ? 'Welcome back 👋' : 'Admin Portal 🔐'}
                  </h2>
                  <p className="text-white/40 text-sm mt-1">
                    {activeTab === 'employee'
                      ? 'Sign in to access your company intranet.'
                      : 'Restricted access — authorised personnel only.'}
                  </p>
                </div>

                {/* Error / Success */}
                {error && (
                  <div className="mb-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-sm">
                    <span className="material-symbols-outlined text-base">error</span>
                    {error}
                  </div>
                )}

                {/* Login Form */}
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white/50 text-xs font-semibold uppercase tracking-widest mb-1.5">
                      Corporate Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={activeTab === 'admin' ? 'sarah.jenkins@pulse.com' : 'jamie.doe@pulse.com'}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs font-semibold uppercase tracking-widest mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">
                          {showPassword ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm tracking-wide hover:from-indigo-500 hover:to-violet-500 active:scale-[0.98] transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Authenticating…
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-base">login</span>
                        Sign In Securely
                      </>
                    )}
                  </button>
                </form>

                {/* Sign Up Link */}
                <p className="text-center text-white/30 text-sm mt-5">
                  New employee?{' '}
                  <button
                    onClick={() => switchView('signup')}
                    className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors cursor-pointer underline underline-offset-2"
                  >
                    Create your account
                  </button>
                </p>

                {/* Quick Login */}
                <div className="mt-7 pt-6 border-t border-white/5">
                  <p className="text-white/25 text-xs font-semibold uppercase tracking-widest mb-3">
                    ⚡ Quick Demo Access
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {sampleUsers.map((user) => (
                      <button
                        key={user.email}
                        onClick={() => handleQuickLogin(user.email, user.type)}
                        className="flex items-center gap-2.5 p-2.5 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/40 rounded-xl cursor-pointer transition-all active:scale-95 group"
                      >
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-8 h-8 rounded-full object-cover border border-white/10 flex-shrink-0"
                        />
                        <div className="text-left overflow-hidden">
                          <p className="text-white text-xs font-semibold truncate leading-tight">{user.name}</p>
                          <span
                            className={`text-[10px] font-bold ${
                              user.type === 'admin' ? 'text-amber-400' : 'text-emerald-400'
                            }`}
                          >
                            {user.type === 'admin' ? '🔑 Admin' : '👤 Employee'}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              /* ── SIGN UP VIEW ── */
              <>
                {/* Back button */}
                <button
                  onClick={() => switchView('login')}
                  className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-sm mb-6 transition-colors cursor-pointer w-fit group"
                >
                  <span className="material-symbols-outlined text-base group-hover:-translate-x-1 transition-transform">
                    arrow_back
                  </span>
                  Back to Sign In
                </button>

                <div className="mb-6">
                  <h2 className="text-white text-2xl font-bold tracking-tight">Create Account ✨</h2>
                  <p className="text-white/40 text-sm mt-1">
                    Register your profile on the Pulse network.
                  </p>
                </div>

                {error && (
                  <div className="mb-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-sm">
                    <span className="material-symbols-outlined text-base">error</span>
                    {error}
                  </div>
                )}
                {success && (
                  <div className="mb-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm">
                    <span className="material-symbols-outlined text-base">check_circle</span>
                    {success}
                  </div>
                )}

                <form onSubmit={handleSignupSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-xs font-semibold uppercase tracking-widest mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs font-semibold uppercase tracking-widest mb-1.5">
                        Corporate Email
                      </label>
                      <input
                        type="email"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="jane@pulse.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-xs font-semibold uppercase tracking-widest mb-1.5">
                        Department
                      </label>
                      <input
                        type="text"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        placeholder="Engineering"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs font-semibold uppercase tracking-widest mb-1.5">
                        Job Title
                      </label>
                      <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="Frontend Developer"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold text-sm tracking-wide hover:from-violet-500 hover:to-purple-500 active:scale-[0.98] transition-all shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-2"
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Creating account…
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-base">person_add</span>
                        Register & Sign In
                      </>
                    )}
                  </button>
                </form>

                <p className="text-center text-white/30 text-sm mt-5">
                  Already have an account?{' '}
                  <button
                    onClick={() => switchView('login')}
                    className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors cursor-pointer underline underline-offset-2"
                  >
                    Sign In
                  </button>
                </p>
              </>
            )}
          </div>
        </div>

        {/* Version badge */}
        <p className="text-center text-white/20 text-xs mt-4">
          Pulse Intranet v2.1 · Secured with AES-256 encryption
        </p>
      </div>
    </div>
  );
};

export default Login;
