import { useState, useEffect, useRef, useCallback } from 'react';
import { getKnowledgeGraph } from '../../api/axios';

const typeColors = {
  skill: { bg: 'from-emerald-400 to-teal-500', border: 'border-emerald-500/30', glow: 'shadow-emerald-500/20' },
  certificate: { bg: 'from-amber-400 to-orange-500', border: 'border-amber-500/30', glow: 'shadow-amber-500/20' },
  project: { bg: 'from-primary-400 to-accent-500', border: 'border-primary-500/30', glow: 'shadow-primary-500/20' },
  internship: { bg: 'from-pink-400 to-rose-500', border: 'border-pink-500/30', glow: 'shadow-pink-500/20' },
  resume: { bg: 'from-violet-400 to-purple-500', border: 'border-violet-500/30', glow: 'shadow-violet-500/20' },
  achievement: { bg: 'from-amber-400 to-yellow-500', border: 'border-amber-500/30', glow: 'shadow-amber-500/20' },
  other: { bg: 'from-gray-400 to-gray-500', border: 'border-gray-500/30', glow: 'shadow-gray-500/20' },
};

export default function KnowledgeGraph({ data: initialData }) {
  const [graph, setGraph] = useState(initialData || null);
  const [loading, setLoading] = useState(!initialData);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [dimensions, setDimensions] = useState({ w: 800, h: 500 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    if (!graph) {
      getKnowledgeGraph()
        .then(({ data }) => setGraph(data.data))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, []);

  // Responsive dimensions
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ w: rect.width || 800, h: Math.max(400, rect.height || 500) });
      }
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseDown = useCallback((e) => {
    setDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  }, [offset]);

  const handleMouseMove = useCallback((e) => {
    if (dragging) {
      setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  }, [dragging, dragStart]);

  const handleMouseUp = useCallback(() => setDragging(false), []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!graph) return <div className="text-center py-16 text-gray-500">No graph data available.</div>;

  const { nodes = [], edges = [] } = graph;
  const cx = dimensions.w / 2 + offset.x;
  const cy = dimensions.h / 2 + offset.y;
  const radius = Math.min(dimensions.w, dimensions.h) * 0.32;

  // Arrange nodes in a circle
  const positioned = nodes.map((node, i) => {
    const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2;
    return { ...node, x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
  });

  const nodeMap = {};
  positioned.forEach((n) => { nodeMap[n.id] = n; });

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500px] overflow-hidden cursor-grab active:cursor-grabbing select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* SVG edges */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {edges.map((edge, i) => {
          const from = nodeMap[edge.from];
          const to = nodeMap[edge.to];
          if (!from || !to) return null;
          const isHighlighted = hoveredNode && (hoveredNode === edge.from || hoveredNode === edge.to);
          return (
            <g key={i}>
              <line
                x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                stroke={isHighlighted ? 'rgba(139, 92, 246, 0.4)' : 'rgba(139, 92, 246, 0.12)'}
                strokeWidth={isHighlighted ? 2 : 1}
                strokeDasharray="5,4"
              />
              <text
                x={(from.x + to.x) / 2}
                y={(from.y + to.y) / 2 - 8}
                fill={isHighlighted ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255,255,255,0.15)'}
                fontSize="10"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
              >
                {edge.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Nodes */}
      {positioned.map((node) => {
        const colors = typeColors[node.type] || typeColors.other;
        const isHovered = hoveredNode === node.id;
        return (
          <div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200"
            style={{ left: node.x, top: node.y, zIndex: isHovered ? 10 : 1 }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <div
              className={`px-3 py-2 rounded-xl glass border ${colors.border} ${
                isHovered
                  ? `scale-110 shadow-lg ${colors.glow} bg-white/[0.08]`
                  : 'bg-white/[0.03]'
              } transition-all duration-200`}
            >
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${colors.bg} flex-shrink-0`} />
                <span className="text-[11px] font-medium whitespace-nowrap leading-none">
                  {node.label}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
