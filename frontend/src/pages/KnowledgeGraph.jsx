import { Share2, Info } from 'lucide-react';
import Graph from '../components/graph/KnowledgeGraph';

export default function KnowledgeGraph() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold gradient-text">Knowledge Graph</h1>
        <p className="text-gray-400 text-sm mt-1">
          Visualize the relationships between your skills, projects, certificates, and experiences.
        </p>
      </div>

      {/* Graph container */}
      <div className="glass-card overflow-hidden border border-white/[0.06]">
        <div className="p-4 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Share2 size={18} className="text-primary-400" />
            <h2 className="font-semibold text-[15px]">Skill & Document Network</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Skills', color: 'from-emerald-400 to-teal-500' },
              { label: 'Certificates', color: 'from-amber-400 to-orange-500' },
              { label: 'Projects', color: 'from-primary-400 to-accent-500' },
              { label: 'Internships', color: 'from-pink-400 to-rose-500' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${item.color}`} />
                <span className="text-[10px] text-gray-500 font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <Graph />
      </div>

      {/* Info cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { title: 'Drag to Explore', desc: 'Click and drag to pan around the graph and explore all connections.' },
          { title: 'Hover to Highlight', desc: 'Hover over any node to see its direct connections light up.' },
          { title: 'Built from Your Data', desc: 'The graph is dynamically generated from your uploaded documents and skills.' },
        ].map((item, i) => (
          <div key={i} className="glass-card p-4 border border-white/[0.06]">
            <div className="flex items-start gap-3">
              <Info size={16} className="text-primary-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-sm">{item.title}</h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
