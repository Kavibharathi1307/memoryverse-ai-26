import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0615] flex items-center justify-center p-4">
      <div className="text-center max-w-md animate-fade-in-up">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mx-auto mb-6">
          <Search size={48} className="text-primary-400" />
        </div>
        <h1 className="text-6xl font-bold gradient-text">404</h1>
        <p className="text-xl font-semibold mt-4">Page not found</p>
        <p className="text-gray-400 mt-2 text-sm leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3 mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] transition-all text-sm font-medium"
          >
            <ArrowLeft size={15} />
            Go Back
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 transition-all text-sm font-medium shadow-lg shadow-primary-500/20"
          >
            <Home size={15} />
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
