import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Shield,
  Search,
  Bot,
  Share2,
  Upload,
  LayoutDashboard,
  Star,
} from 'lucide-react';

const features = [
  { icon: LayoutDashboard, title: 'Smart Dashboard', desc: 'Real-time overview of your academic and professional documents, skills, and achievements.' },
  { icon: Upload, title: 'Document Upload', desc: 'Upload PDF, DOCX, and images. Automatic categorization using AI-powered keyword matching.' },
  { icon: Search, title: 'Smart Search', desc: 'Search across all your documents with natural language queries. Find anything instantly.' },
  { icon: Bot, title: 'AI Assistant', desc: 'Ask questions about your skills, resumes, certificates, and get instant answers.' },
  { icon: Share2, title: 'Knowledge Graph', desc: 'Visualize relationships between your skills, projects, certificates, and experiences.' },
  { icon: Shield, title: 'Digital Identity', desc: 'Build and manage your complete digital identity in one secure place.' },
];

const stats = [
  { value: '12+', label: 'Document Types' },
  { value: 'AI', label: 'Powered Search' },
  { value: '100%', label: 'Free & Open' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0a0615]">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-0 -left-40 w-80 h-80 bg-primary-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 -right-40 w-80 h-80 bg-accent-500/15 rounded-full blur-[120px]" />

        <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Sparkles size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">MemoryVerse AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] transition-all text-sm font-medium"
            >
              Sign In
            </Link>
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 transition-all text-sm font-medium shadow-lg shadow-primary-500/20"
            >
              Get Started
            </Link>
          </div>
        </nav>

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-xs font-medium mb-6 animate-fade-in">
            <Star size={12} />
            AI-Powered Digital Identity Platform
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Your{' '}
            <span className="gradient-text">Digital Identity</span>
            <br />
            Powered by AI
          </h1>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            MemoryVerse AI helps students organize, understand, and retrieve their
            academic and professional documents using intelligent AI-powered tools.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 transition-all font-semibold shadow-xl shadow-primary-500/25"
            >
              Get Started Free <ArrowRight size={18} />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] transition-all font-medium"
            >
              Try Guest Mode
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 flex items-center justify-center gap-12 md:gap-20">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold gradient-text">{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Everything you need to{' '}
            <span className="gradient-text">manage your identity</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Upload documents, get AI-powered insights, and build your professional profile.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="glass-card p-6 animate-fade-in-up group cursor-default"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon size={22} className="text-primary-400" />
                </div>
                <h3 className="mt-4 font-semibold text-[15px]">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="glass-card p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to build your{' '}
              <span className="gradient-text">digital identity</span>?
            </h2>
            <p className="mt-4 text-gray-400 max-w-lg mx-auto">
              Start organizing your academic journey with AI-powered tools.
            </p>
            <Link
              to="/login"
              className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 transition-all font-semibold shadow-xl shadow-primary-500/25"
            >
              Get Started Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Sparkles size={14} className="text-primary-400" />
            MemoryVerse AI — Intelligent Digital Identity System
          </div>
          <p className="text-xs text-gray-600">Built with AI. Open source.</p>
        </div>
      </footer>
    </div>
  );
}
