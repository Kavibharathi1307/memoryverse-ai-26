import { FileText, FolderGit2, Award, Code, Briefcase, Star } from 'lucide-react';
import Card from '../ui/Card';

const statCards = [
  { label: 'Documents', icon: FileText, key: 'totalDocuments', color: 'from-primary-500 to-accent-500' },
  { label: 'Projects', icon: FolderGit2, key: 'projects', color: 'from-blue-400 to-cyan-500' },
  { label: 'Certificates', icon: Award, key: 'certificates', color: 'from-amber-400 to-orange-500' },
  { label: 'Skills', icon: Code, key: 'skills', color: 'from-emerald-400 to-teal-500' },
  { label: 'Internships', icon: Briefcase, key: 'internships', color: 'from-pink-400 to-rose-500' },
  { label: 'Achievements', icon: Star, key: 'achievements', color: 'from-violet-400 to-purple-500' },
];

export default function DashboardCards({ data }) {
  if (!data) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {statCards.map((stat, i) => {
        const Icon = stat.icon;
        const value = data[stat.key];
        return (
          <Card key={stat.key} className="text-center p-5 animate-fade-in-up" glow>
            <div
              className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} p-[2px] mx-auto`}
            >
              <div className="w-full h-full rounded-[10px] bg-[#0a0615] flex items-center justify-center">
                <Icon size={18} className="text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold mt-3 gradient-text">
              {typeof value === 'number' ? value : 0}
            </p>
            <p className="text-xs text-gray-400 mt-1 font-medium">{stat.label}</p>
          </Card>
        );
      })}
    </div>
  );
}
