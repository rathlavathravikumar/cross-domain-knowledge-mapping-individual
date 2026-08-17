import React, { useState } from 'react';
import { 
  Sliders, 
  Plus, 
  Trash2, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Share2, 
  Download, 
  Upload, 
  Globe, 
  Database,
  Sparkles
} from 'lucide-react';

interface MappingItem {
  id: string;
  sourceConcept: string;
  sourceDomain: string;
  relation: string;
  targetConcept: string;
  targetDomain: string;
}

const INITIAL_MAPPINGS: MappingItem[] = [
  {
    id: '1',
    sourceConcept: 'Biological Neuron',
    sourceDomain: 'Neuroscience',
    relation: 'mathematically_modeled_as',
    targetConcept: 'Perceptron Activation',
    targetDomain: 'Artificial Intelligence'
  },
  {
    id: '2',
    sourceConcept: 'Quantum Superposition',
    sourceDomain: 'Physics',
    relation: 'enables_exponential_speedup_for',
    targetConcept: 'Shor Algorithm Factoring',
    targetDomain: 'Cryptography'
  },
  {
    id: '3',
    sourceConcept: 'Protein 3D Structure',
    sourceDomain: 'Biology',
    relation: 'predicted_via_attention_by',
    targetConcept: 'AlphaFold Transformer',
    targetDomain: 'Deep Learning'
  }
];

export const CrossDomainMapperTab: React.FC = () => {
  const [mappings, setMappings] = useState<MappingItem[]>(INITIAL_MAPPINGS);
  const [sourceConcept, setSourceConcept] = useState('');
  const [sourceDomain, setSourceDomain] = useState('Neuroscience');
  const [relation, setRelation] = useState('analogous_to');
  const [targetConcept, setTargetConcept] = useState('');
  const [targetDomain, setTargetDomain] = useState('Artificial Intelligence');
  const [successMsg, setSuccessMsg] = useState('');

  const domains = [
    'Artificial Intelligence',
    'Neuroscience',
    'Biology',
    'Physics',
    'Quantitative Finance',
    'Cryptography',
    'Cognitive Psychology',
    'Robotics'
  ];

  const handleAddMapping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceConcept.trim() || !targetConcept.trim()) return;

    const newMapping: MappingItem = {
      id: String(Date.now()),
      sourceConcept: sourceConcept.trim(),
      sourceDomain,
      relation: relation.trim(),
      targetConcept: targetConcept.trim(),
      targetDomain
    };

    setMappings([newMapping, ...mappings]);
    setSourceConcept('');
    setTargetConcept('');
    setSuccessMsg('Cross-domain relationship successfully added to active topology!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleRemove = (id: string) => {
    setMappings(mappings.filter(m => m.id !== id));
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(mappings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cross-domain-ontology.json';
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Custom Cross-Domain Ontology Mapper</h2>
            <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100">
              Graph Architect
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Build custom conceptual bridges between disparate fields of science, computing, and economics.
          </p>
        </div>

        <button
          onClick={handleExportJSON}
          className="flex items-center space-x-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/80 rounded-xl text-xs font-semibold shadow-xs transition"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span>Export Mappings</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form: 5 Cols */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <Plus className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Construct New Bridge</h3>
            </div>

            <form onSubmit={handleAddMapping} className="space-y-4">
              {/* Source Entity */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Source Concept</span>
                <input
                  type="text"
                  value={sourceConcept}
                  onChange={(e) => setSourceConcept(e.target.value)}
                  placeholder="e.g. Hebbian Learning"
                  className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
                <select
                  value={sourceDomain}
                  onChange={(e) => setSourceDomain(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {domains.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Relationship Predicate */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Relationship Predicate
                </label>
                <input
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="e.g. inspired_by, solves, accelerates"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono font-semibold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              {/* Target Entity */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Target Concept</span>
                <input
                  type="text"
                  value={targetConcept}
                  onChange={(e) => setTargetConcept(e.target.value)}
                  placeholder="e.g. Stochastic Gradient Descent"
                  className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
                <select
                  value={targetDomain}
                  onChange={(e) => setTargetDomain(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-slate-200 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {domains.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Link Cross-Domain Concepts</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right List: 7 Cols */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Active Cross-Domain Bridges ({mappings.length})
                </h3>
              </div>
            </div>

            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {mappings.map((m) => (
                <div
                  key={m.id}
                  className="p-4 bg-slate-50/80 rounded-xl border border-slate-200/80 hover:border-indigo-200 transition space-y-2.5"
                >
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-bold">
                        {m.sourceDomain}
                      </span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                      <span className="px-2 py-0.5 bg-purple-50 text-purple-700 rounded text-[10px] font-bold">
                        {m.targetDomain}
                      </span>
                    </div>

                    <button
                      onClick={() => handleRemove(m.id)}
                      className="text-slate-400 hover:text-rose-600 transition p-1"
                      title="Remove mapping"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
                      {m.sourceConcept}
                    </span>
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded font-mono text-[11px] uppercase font-bold">
                      {m.relation}
                    </span>
                    <span className="font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
                      {m.targetConcept}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
