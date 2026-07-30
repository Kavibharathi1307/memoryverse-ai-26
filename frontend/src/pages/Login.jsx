import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, User, Mail, ArrowRight, Eye, EyeOff, Star } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('guest');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate login delay
    setTimeout(() => {
      login({ name: name || 'Guest User', email: email || 'guest@memoryverse.ai' });
      navigate('/dashboard', { replace: true });
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#0a0615] flex items-center justify-center p-4 bg-grid relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/8 via-transparent to-accent-500/8 pointer-events-none" />

      <div className="relative w-full max-w-md animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto shadow-xl shadow-primary-500/25 animate-float">
            <Sparkles size={30} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold mt-4 gradient-text">MemoryVerse AI</h1>
          <p className="text-gray-400 mt-1.5 text-sm">Intelligent Digital Identity System</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8 border border-white/[0.08]">
          {/* Mode toggle */}
          <div className="flex gap-2 mb-6 p-1 rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <button
              onClick={() => setMode('guest')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                mode === 'guest'
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Guest Mode
            </button>
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'login' && (
              <>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-sm text-white placeholder-gray-500 transition-all"
                    required
                  />
                </div>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-sm text-white placeholder-gray-500 transition-all"
                    required
                  />
                </div>
              </>
            )}

            {mode === 'guest' && (
              <>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name (optional)"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-sm text-white placeholder-gray-500 transition-all"
                  />
                </div>
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-primary-500/5 border border-primary-500/15 text-xs text-primary-300">
                  <Star size={12} className="flex-shrink-0" />
                  Explore instantly with pre-loaded sample data.
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 transition-all font-medium flex items-center justify-center gap-2 shadow-lg shadow-primary-500/20 disabled:opacity-70"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {mode === 'guest' ? 'Enter Dashboard' : 'Sign In'}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-xs text-gray-600">
          By continuing, you agree to the Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
