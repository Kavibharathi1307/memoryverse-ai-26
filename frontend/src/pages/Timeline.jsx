import { useState, useEffect } from 'react';
import { getTimeline } from '../api/axios';
import TimelineCard from '../components/timeline/TimelineCard';
import { Calendar, Clock } from 'lucide-react';

export default function Timeline() {
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTimeline()
      .then(({ data }) => setTimeline(data.data))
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
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold gradient-text">Timeline</h1>
        <p className="text-gray-400 text-sm mt-1">
          Your academic and professional journey visualized chronologically.
        </p>
      </div>

      {timeline.length === 0 ? (
        <div className="text-center py-20 glass-card">
          <Calendar size={48} className="text-gray-600 mx-auto" />
          <p className="text-gray-400 mt-4 font-medium">No timeline events yet</p>
          <p className="text-sm text-gray-500 mt-1">Upload documents to build your timeline.</p>
        </div>
      ) : (
        <div className="relative">
          {timeline.map((yearData, yearIndex) => (
            <div key={yearData.year} className="mb-10 last:mb-0">
              {/* Year header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/20 inline-flex items-center gap-2">
                  <Clock size={15} className="text-primary-400" />
                  <span className="font-bold gradient-text text-lg">{yearData.year}</span>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-primary-500/20 to-transparent" />
              </div>

              {/* Events */}
              <div className="space-y-1">
                {yearData.events.map((event, eventIndex) => (
                  <TimelineCard
                    key={eventIndex}
                    event={event}
                    index={eventIndex}
                    isLast={
                      yearIndex === timeline.length - 1 &&
                      eventIndex === yearData.events.length - 1
                    }
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
