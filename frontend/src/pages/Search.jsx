import { useState, useEffect } from 'react';
import { searchDocuments } from '../api/axios';
import SearchBar from '../components/search/SearchBar';
import Card from '../components/ui/Card';
import { FileText, Search as SearchIcon, Hash } from 'lucide-react';

const quickFilters = [
  { label: 'Certificates', query: 'certificate' },
  { label: 'Projects', query: 'project' },
  { label: 'Internships', query: 'internship' },
  { label: 'Resume', query: 'resume' },
  { label: 'React', query: 'react' },
  { label: 'Python', query: 'python' },
  { label: 'AWS', query: 'aws' },
];

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }
    const timer = setTimeout(() => {
      setLoading(true);
      setHasSearched(true);
      searchDocuments(query)
        .then(({ data }) => setResults(data.data))
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold gradient-text">Smart Search</h1>
        <p className="text-gray-400 text-sm mt-1">
          Search across all your documents, skills, and achievements.
        </p>
      </div>

      <SearchBar onSearch={setQuery} />

      {/* Quick filters */}
      {!query && (
        <div className="animate-fade-in">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Quick Filters</p>
          <div className="flex flex-wrap gap-2">
            {quickFilters.map((f) => (
              <button
                key={f.label}
                onClick={() => setQuery(f.query)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] hover:border-primary-500/30 transition-all text-sm text-gray-400 hover:text-white"
              >
                <Hash size={12} />
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
        </div>
      )}

      {/* No results */}
      {!loading && hasSearched && results.length === 0 && (
        <div className="text-center py-16 glass-card">
          <SearchIcon size={48} className="text-gray-600 mx-auto" />
          <p className="text-gray-300 mt-4 font-medium">No results found</p>
          <p className="text-sm text-gray-500 mt-1">
            Nothing matches "{query}". Try different keywords.
          </p>
        </div>
      )}

      {/* Results */}
      {!loading && results.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm text-gray-400">
            <span className="text-white font-semibold">{results.length}</span> result{results.length !== 1 && 's'} found
          </p>
          {results.map((doc, i) => (
            <Card
              key={doc.id || doc._id || i}
              className="p-4 animate-fade-in-up flex items-start gap-4"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center flex-shrink-0">
                <FileText size={18} className="text-primary-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[15px]">{doc.title}</h3>
                {doc.description && (
                  <p className="text-sm text-gray-400 mt-0.5 line-clamp-1">{doc.description}</p>
                )}
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-primary-500/10 text-primary-400 font-medium border border-primary-500/20 capitalize">
                    {doc.category}
                  </span>
                  {(doc.skills || []).slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] text-gray-400 border border-white/[0.04]"
                    >
                      {skill}
                    </span>
                  ))}
                  {(doc.skills || []).length > 4 && (
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] text-gray-500">
                      +{doc.skills.length - 4} more
                    </span>
                  )}
                </div>
              </div>
              <span className="text-[11px] text-gray-500 whitespace-nowrap font-mono">{doc.date}</span>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
