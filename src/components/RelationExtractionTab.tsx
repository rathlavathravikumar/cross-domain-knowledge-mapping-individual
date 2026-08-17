import React, { useState } from 'react';
import { RelationResult } from '../types';
import { 
  Share2, 
  Sparkles, 
  ArrowRight, 
  Loader2, 
  Copy, 
  Check, 
  Download, 
  GitMerge, 
  Layers, 
  CheckCircle2, 
  Cpu
} from 'lucide-react';

const RELATION_PRESETS = [
  {
    title: 'Protein Structure Prediction',
    text: 'AlphaFold solves protein folding by utilizing transformer architectures to predict amino acid residue structures, directly accelerating pharmaceutical drug discovery.'
  },
  {
    title: 'Neuro-Inspired AI',
    text: 'Synaptic plasticity in biological cortex regulates long-term potentiation, inspiring spike-timing algorithms in neuromorphic computing hardware.'
  },
  {
    title: 'Financial Machine Learning',
    text: 'Reinforcement learning powers automated market making by optimizing liquidity order books and reducing slippage during volatile trading intervals.'
  }
];

export const RelationExtractionTab: React.FC = () => {
  const [text, setText] = useState<string>(RELATION_PRESETS[0].text);
  const [relations, setRelations] = useState<RelationResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [addedMsg, setAddedMsg] = useState<string>('');

  const handleExtractRelations = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/nlp/extract-relations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await res.json();
      setRelations(data);
    } catch (err) {
      console.error('Failed to extract relations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(relations, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Relation Extraction & Triplet Mining</h2>
            <span className="px-2 py-0.5 text-xs font-semibold bg-purple-50 text-purple-700 rounded-md border border-purple-100">
              REBEL Pipeline
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Construct semantic predicates and directional graph edges from unstructured multi-domain discourse.
          </p>
        </div>

        {/* Presets */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Presets:</span>
          <div className="flex flex-wrap gap-1.5">
            {RELATION_PRESETS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setText(p.text);
                  setRelations([]);
                }}
                className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {addedMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{addedMsg}</span>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Text Input */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Share2 className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Input Corpus</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">{text.length} chars</span>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 text-sm leading-relaxed transition"
              placeholder="Enter text describing cross-domain dependencies, cause-and-effect, or system interactions..."
            />

            <div className="flex justify-between items-center pt-2">
              <span className="text-xs text-slate-400">Extracts (Subject, Relation, Object)</span>
              <button
                onClick={handleExtractRelations}
                disabled={loading}
                className="flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Extract Triplet Edges</span>
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-5 rounded-2xl shadow-xs space-y-3">
            <div className="flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-indigo-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-200">Ontology Triplet Schema</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Extracted relations automatically populate the knowledge graph adjacency matrix, enabling topological path-finding and interdisciplinary similarity queries.
            </p>
          </div>
        </div>

        {/* Right Column: Relations Table & Triplet Cards */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <GitMerge className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Discovered Triplet Relations ({relations.length})
                </h3>
              </div>

              {relations.length > 0 && (
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'JSON'}</span>
                </button>
              )}
            </div>

            {/* Relations List */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {relations.length === 0 ? (
                <div className="text-center py-16 text-slate-400 space-y-2">
                  <Share2 className="w-10 h-10 mx-auto text-slate-300 stroke-[1.5]" />
                  <p className="text-xs text-slate-500">Run extraction to identify relation triplets in the text.</p>
                </div>
              ) : (
                relations.map((rel, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50/80 rounded-xl border border-slate-200/80 hover:border-indigo-200 transition space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[11px] font-bold border border-indigo-100">
                        {rel.domain || 'Cross-Domain'}
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-semibold text-emerald-700">
                          {(rel.confidence * 100).toFixed(0)}% confidence
                        </span>
                      </div>
                    </div>

                    {/* Triplet Representation Visual */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-slate-900 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
                        {rel.subject}
                      </span>
                      <div className="flex items-center space-x-1 px-2 py-1 bg-indigo-600 text-white rounded-md font-mono text-[11px] uppercase font-bold tracking-wider">
                        <span>{rel.relation}</span>
                        <ArrowRight className="w-3 h-3 ml-0.5" />
                      </div>
                      <span className="font-bold text-slate-900 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
                        {rel.object}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
