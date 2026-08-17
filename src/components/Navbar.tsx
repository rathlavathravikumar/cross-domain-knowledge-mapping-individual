import React, { useState } from 'react';
import { TabType } from '../types';
import { Network, FileText, Share2, Search, Sliders, Cpu, GraduationCap, Info } from 'lucide-react';
import { ProjectInfoModal } from './ProjectInfoModal';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [showInfoModal, setShowInfoModal] = useState(false);

  const tabs = [
    { id: 'graph' as TabType, label: 'Knowledge Graph', icon: Network, badge: 'Interactive' },
    { id: 'entity' as TabType, label: 'Entity Extraction', icon: FileText, badge: 'NER' },
    { id: 'relation' as TabType, label: 'Relation Extraction', icon: Share2, badge: 'Triplets' },
    { id: 'search' as TabType, label: 'Semantic Search', icon: Search, badge: 'Vector' },
    { id: 'mapper' as TabType, label: 'Domain Mapper', icon: Sliders, badge: 'Custom' },
  ];

  return (
    <>
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo & Product Title */}
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-700 via-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 ring-1 ring-white/20">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-base font-bold text-slate-900 tracking-tight">KNOWLEDGE-X</span>
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100/80">
                    Capstone Edition
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium hidden sm:block">
                  Student NLP & Cross-Domain Knowledge Mapping System
                </p>
              </div>
            </div>

            {/* Navigation tabs */}
            <nav className="hidden md:flex items-center space-x-1.5 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/60">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                      isActive
                        ? 'bg-white text-indigo-700 shadow-xs ring-1 ring-slate-200/60'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Engine Status & About Project indicator */}
            <div className="hidden lg:flex items-center space-x-3">
              <button
                onClick={() => setShowInfoModal(true)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition"
              >
                <GraduationCap className="w-4 h-4 text-indigo-600" />
                <span>Project Info</span>
              </button>

              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-50/80 border border-emerald-200/60 text-xs font-medium text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>NLP Engine Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile nav bar */}
        <div className="md:hidden flex overflow-x-auto px-3 py-2 bg-slate-50 border-t border-slate-200/80 space-x-1.5 no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200/80'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <ProjectInfoModal isOpen={showInfoModal} onClose={() => setShowInfoModal(false)} />
    </>
  );
};

