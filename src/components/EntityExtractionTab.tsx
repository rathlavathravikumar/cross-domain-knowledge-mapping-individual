import React, { useState } from 'react';
import { EntityResult } from '../types';
import { 
  FileText, 
  Sparkles, 
  Copy, 
  Check, 
  Loader2, 
  Filter, 
  Download, 
  BarChart2, 
  Tag, 
  Layers, 
  Cpu, 
  BookOpen
} from 'lucide-react';

const PRESETS = [
  {
    title: 'Biomedicine & AI',
    text: 'AlphaFold developed by Google DeepMind uses transformer architecture to solve the protein folding problem, impacting biomedical research across Stanford, MIT, and global pharmaceutical laboratories.'
  },
  {
    title: 'Neuroscience & Deep Learning',
    text: 'Biological synaptic plasticity and spike-timing-dependent plasticity inspire backpropagation variants in Artificial Neural Networks, bridging cognitive neuroscience and deep reinforcement learning.'
  },
  {
    title: 'Quantitative Finance & Risk',
    text: 'High-frequency algorithmic trading algorithms utilize Graph Neural Networks and Monte Carlo simulations to calculate Value-at-Risk under extreme market volatility for Goldman Sachs and Citadel.'
  },
  {
    title: 'Quantum Information',
    text: 'Quantum error correction codes implemented on superconducting qubits provide fault-tolerant cryptography algorithms, challenging RSA encryption standards governed by NIST.'
  }
];

export const EntityExtractionTab: React.FC = () => {
  const [text, setText] = useState<string>(PRESETS[0].text);
  const [entities, setEntities] = useState<EntityResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [copied, setCopied] = useState<boolean>(false);

  const handleExtract = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/nlp/extract-entities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await res.json();
      setEntities(data);
    } catch (err) {
      console.error('Failed to extract entities:', err);
    } finally {
      setLoading(false);
    }
  };

  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'TECH':
        return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', badge: 'bg-blue-600' };
      case 'ORG':
        return { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', badge: 'bg-purple-600' };
      case 'CONCEPT':
        return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', badge: 'bg-emerald-600' };
      case 'GPE':
        return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', badge: 'bg-amber-600' };
      case 'PERSON':
        return { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', badge: 'bg-rose-600' };
      default:
        return { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200', badge: 'bg-slate-600' };
    }
  };

  const filteredEntities = selectedType === 'ALL'
    ? entities
    : entities.filter(e => e.type === selectedType);

  const uniqueTypes = Array.from(new Set(entities.map(e => e.type)));

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(entities, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Named Entity Recognition (NER) Studio</h2>
            <span className="px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded-md border border-blue-100">
              Corpus Parser
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Extract domain-specific terminology, institutions, methodologies, and technical primitives.
          </p>
        </div>

        {/* Quick presets bar */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Presets:</span>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setText(p.text);
                  setEntities([]);
                }}
                className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Text Input & Highlighter */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Input Corpus</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">{text.length} characters</span>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 text-sm leading-relaxed transition"
              placeholder="Paste scientific literature, abstract, or domain article..."
            />

            <div className="flex justify-between items-center pt-2">
              <span className="text-xs text-slate-400">Custom Bio-NER & Heuristic Tokenizer Pipeline</span>
              <button
                onClick={handleExtract}
                disabled={loading}
                className="flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Run Extraction Pipeline</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          {entities.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Entities</span>
                <span className="text-xl font-bold text-slate-900">{entities.length}</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Categories</span>
                <span className="text-xl font-bold text-indigo-600">{uniqueTypes.length}</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Avg. Confidence</span>
                <span className="text-xl font-bold text-emerald-600">
                  {entities.length > 0
                    ? `${(
                        (entities.reduce((acc, curr) => acc + (curr.confidence || 0.9), 0) / entities.length) *
                        100
                      ).toFixed(0)}%`
                    : '0%'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Entity Output & Filtering */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <div className="flex flex-wrap justify-between items-center pb-3 border-b border-slate-100 gap-2">
              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Extracted Entities</h3>
              </div>

              {entities.length > 0 && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCopyJSON}
                    className="flex items-center space-x-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'JSON'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Filter chips */}
            {entities.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedType('ALL')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                    selectedType === 'ALL'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All ({entities.length})
                </button>
                {uniqueTypes.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedType(t)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                      selectedType === t
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t} ({entities.filter(e => e.type === t).length})
                  </button>
                ))}
              </div>
            )}

            {/* Entities List */}
            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredEntities.length === 0 ? (
                <div className="text-center py-16 text-slate-400 space-y-2">
                  <FileText className="w-10 h-10 mx-auto text-slate-300 stroke-[1.5]" />
                  <p className="text-xs text-slate-500">Run extraction to isolate key entities from the input corpus.</p>
                </div>
              ) : (
                filteredEntities.map((ent, idx) => {
                  const style = getTypeStyle(ent.type);
                  return (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border ${style.bg} ${style.border} flex items-center justify-between transition hover:shadow-xs`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-bold text-white ${style.badge}`}>
                          {ent.type}
                        </span>
                        <span className="font-bold text-slate-800 text-sm">{ent.text}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-emerald-500 h-full rounded-full"
                            style={{ width: `${(ent.confidence * 100).toFixed(0)}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono font-semibold text-slate-600">
                          {(ent.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
