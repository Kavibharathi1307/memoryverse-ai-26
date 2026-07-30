import { useState, useEffect } from 'react';
import { getDashboard } from '../api/axios';
import DashboardCards from '../components/dashboard/DashboardCards';
import Card from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';
import {
  FileText,
  TrendingUp,
  Clock,
  FolderGit2,
  Award,
  BookOpen,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const categoryIcons = {
  Certificates: Award,
  Projects: FolderGit2,
  Internships: BookOpen,
  Achievements: TrendingUp,
  Resume: FileText,
  Skills: BookOpen,
  Other: FileText,
};

const categoryGradients = {
  Certificates: 'from-amber-500/20 to-orange-500/20',
  Projects: 'from-primary-500/20 to-accent-500/20',
  Internships: 'from-emerald-500/20 to-teal-500/20',
  Achievements: 'from-pink-500/20 to-rose-500/20',
  Resume: 'from-violet-500/20 to-purple-500/20',
  Skills: 'from-cyan-500/20 to-teal-500/20',
};

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(({ data }) => setData(data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            Welcome back,{' '}
            <span className="gradient-text">{user?.name?.split(' ')[0] || 'Guest'}</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">Here is your academic overview.</p>
        </div>
        <Link
          to="/upload"
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 transition-all text-sm font-medium shadow-lg shadow-primary-500/20"
        >
          <Sparkles size={16} />
          Upload Document
        </Link>
      </div>

      {/* Stats cards */}
      <DashboardCards data={data} />

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <Card className="p-6">
          <h2 className="text-base font-semibold mb-5 flex items-center gap-2">
            <TrendingUp size={16} className="text-primary-400" />
            Category Breakdown
          </h2>
          <div className="space-y-4">
            {data?.categoryBreakdown?.map((cat, i) => {
              const Icon = categoryIcons[cat.name] || FileText;
              const total = data.categoryBreakdown.reduce((a, c) => a + c.value, 0);
              const pct = total > 0 ? (cat.value / total) * 100 : 0;
              const grad = categoryGradients[cat.name] || 'from-gray-500/20 to-gray-500/20';
              return (
                <div key={i} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${grad} flex items-center justify-center`}>
                        <Icon size={14} className="text-gray-300" />
                      </div>
                      <span className="text-sm font-medium">{cat.name}</span>
                    </div>
                    <span className="text-sm font-semibold">{cat.value}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/[0.04] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${pct}%`, background: cat.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Recent Uploads */}
        <Card className="p-6">
          <h2 className="text-base font-semibold mb-5 flex items-center gap-2">
            <Clock size={16} className="text-primary-400" />
            Recent Uploads
          </h2>
          <div className="space-y-2">
            {data?.recentUploads?.length > 0 ? (
              data.recentUploads.map((doc, i) => (
                <div
                  key={doc.id || i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-all animate-fade-in-up group"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
                    <FileText size={15} className="text-primary-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate group-hover:text-primary-300 transition-colors">
                      {doc.title}
                    </p>
                    <p className="text-[11px] text-gray-500 font-mono">{doc.date}</p>
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] text-gray-400 font-medium capitalize border border-white/[0.04]">
                    {doc.category}
                  </span>
                  <ArrowUpRight size={14} className="text-gray-600 group-hover:text-primary-400 transition-colors flex-shrink-0" />
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-8">No uploads yet.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
