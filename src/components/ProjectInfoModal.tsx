import React from 'react';
import { GraduationCap, BookOpen, Code2, Users, Layers, Award, Terminal, Cpu, Sparkles, X, CheckCircle2 } from 'lucide-react';

interface ProjectInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectInfoModal: React.FC<ProjectInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-indigo-600/40 rounded-xl border border-indigo-400/30">
              <GraduationCap className="w-6 h-6 text-indigo-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-400/20">
                  Capstone Project
                </span>
                <span className="text-xs text-slate-400">CS & Data Science</span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">Cross-Domain Knowledge Mapping System</h3>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-600">
          {/* Abstract */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Project Abstract</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
              This academic research system provides an end-to-end Natural Language Processing (NLP) and graph topology framework for mining interdisciplinary concepts across scientific domains. Built as a student capstone project in Applied Computational Linguistics and Graph Intelligence.
            </p>
          </div>

          {/* Key Algorithms implemented */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <Code2 className="w-4 h-4 text-indigo-600" />
              <span>Implemented Architecture & Modules</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1">
                <span className="font-bold text-slate-900 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Custom NER Tokenizer</span>
                </span>
                <p className="text-slate-500 text-[11px]">
                  Heuristic & vocabulary-driven entity recognition classifying tech, org, and concept primitives.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1">
                <span className="font-bold text-slate-900 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Triplet Relation Extractor</span>
                </span>
                <p className="text-slate-500 text-[11px]">
                  Subject-Predicate-Object directional dependency parsing for automated ontology construction.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1">
                <span className="font-bold text-slate-900 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Vector Corpus Indexer</span>
                </span>
                <p className="text-slate-500 text-[11px]">
                  Lexical-semantic similarity scoring engine matching domain queries to multi-disciplinary literature.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1">
                <span className="font-bold text-slate-900 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Interactive Graph Visualizer</span>
                </span>
                <p className="text-slate-500 text-[11px]">
                  Barnes-Hut physics simulation with force-directed and hierarchical graph topologies.
                </p>
              </div>
            </div>
          </div>

          {/* Student Team note */}
          <div className="p-4 bg-indigo-50/70 rounded-xl border border-indigo-100 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-3">
              <Users className="w-4 h-4 text-indigo-700" />
              <div>
                <span className="font-bold text-indigo-900 block">Student Engineering Initiative</span>
                <span className="text-indigo-600 text-[11px]">Department of Computer Science & Artificial Intelligence</span>
              </div>
            </div>
            <span className="px-2.5 py-1 bg-white text-indigo-800 font-semibold rounded-md border border-indigo-200 text-[11px]">
              Final Evaluation Version
            </span>
          </div>
        </div>

        {/* Footer Modal Action */}
        <div className="p-4 bg-slate-50 border-t border-slate-200/80 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition shadow-xs"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
