import { FileText, Award, Briefcase, Code, Star, BookOpen } from 'lucide-react';

const iconMap = {
  Award, Code, Briefcase, Star, BookOpen, FileText,
};

const colorMap = {
  certificate: 'from-amber-400 to-orange-500',
  project: 'from-primary-400 to-accent-500',
  internship: 'from-emerald-400 to-teal-500',
  achievement: 'from-pink-400 to-rose-500',
  skill: 'from-cyan-400 to-teal-500',
  resume: 'from-violet-400 to-purple-500',
};

export default function TimelineCard({ event, isLast, index }) {
  const Icon = iconMap[event.icon] || FileText;
  const gradient = colorMap[event.icon] || 'from-gray-400 to-gray-500';

  return (
    <div
      className="relative flex gap-4 animate-fade-in-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Icon column */}
      <div className="flex flex-col items-center">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} p-[2px] flex-shrink-0`}>
          <div className="w-full h-full rounded-[10px] bg-[#0a0615] flex items-center justify-center">
            <Icon size={17} className="text-white" />
          </div>
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-gradient-to-b from-white/[0.08] to-transparent mt-2" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <div className="glass-card p-4 group cursor-default">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-semibold text-[15px] text-white group-hover:text-primary-300 transition-colors">
                {event.title}
              </h3>
              {event.description && (
                <p className="text-sm text-gray-400 mt-1 line-clamp-2">{event.description}</p>
              )}
            </div>
            <span className="text-[11px] text-gray-500 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/[0.04] font-mono">
              {event.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
