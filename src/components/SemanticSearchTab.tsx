import React, { useState, useEffect } from 'react';
import { SearchResultItem } from '../types';
import { 
  Search, 
  Sparkles, 
  BookOpen, 
  ExternalLink, 
  Loader2, 
  Filter, 
  Bookmark, 
  Tag, 
  Layers,
  FileCheck,
  Share2
} from 'lucide-react';

const SUGGESTED_QUERIES = [
  'AlphaFold protein structure prediction',
  'Graph Neural Networks in Neuroscience',
  'Algorithmic trading reinforcement learning',
  'Multi-domain Named Entity Recognition'
];

export const SemanticSearchTab: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedDomain, setSelectedDomain] = useState<string>('ALL');

  const searchCorpus = async (searchQuery: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/nlp/semantic-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery })
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error('Semantic search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchCorpus('');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchCorpus(query);
  };

  const handleSuggestionClick = (suggested: string) => {
    setQuery(suggested);
    searchCorpus(suggested);
  };

  const filteredResults = selectedDomain === 'ALL'
    ? results
    : results.filter(r => r.domain.toLowerCase().includes(selectedDomain.toLowerCase()));

  const domains = ['ALL', 'AI', 'Biomedicine', 'FinTech', 'NLP'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Semantic Cross-Domain Search</h2>
              <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-md border border-emerald-100">
                Vector Similarity
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Locate relevant papers, methodologies, and cross-disciplinary references using contextual embedding vectors.
            </p>
          </div>
        </div>

        {/* Search input form */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cross-domain concepts, algorithms, biological targets, or financial models..."
              className="w-full pl-11 pr-4 py-3 bg-slate-50/70 focus:bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-slate-800 transition"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition flex items-center space-x-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>Semantic Search</span>
          </button>
        </form>

        {/* Suggested Queries */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-[11px]">Suggested:</span>
          {SUGGESTED_QUERIES.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSuggestionClick(q)}
              className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 rounded-lg transition"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Domain Filters & Result Stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Filter Domain:</span>
          <div className="flex bg-slate-200/80 p-1 rounded-xl">
            {domains.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDomain(d)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  selectedDomain === d
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <span className="text-xs text-slate-500 font-mono">
          Showing {filteredResults.length} indexed documents
        </span>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        {filteredResults.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-16 text-center text-slate-400 space-y-2 shadow-xs">
            <BookOpen className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
            <p className="text-sm text-slate-600 font-medium">No cross-domain literature matched your search.</p>
            <p className="text-xs text-slate-400">Try searching for broader keywords like 'AlphaFold', 'Neural Networks', or 'Trading'.</p>
          </div>
        ) : (
          filteredResults.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:border-indigo-200 transition space-y-3"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs font-semibold border border-indigo-100">
                    {doc.domain}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{doc.title}</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-xs font-mono font-bold flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>{(doc.similarityScore * 100).toFixed(0)}% Match</span>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">{doc.snippet}</p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">Concepts:</span>
                  {doc.keyConcepts.map((concept, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-medium border border-slate-200/60"
                    >
                      {concept}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-2 text-xs text-indigo-600 font-medium cursor-pointer hover:text-indigo-800">
                  <span>View Knowledge Graph Subgraph</span>
                  <Share2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
