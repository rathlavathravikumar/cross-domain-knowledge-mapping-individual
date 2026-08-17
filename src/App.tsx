import React, { useState } from 'react';
import { TabType } from './types';
import { Navbar } from './components/Navbar';
import { KnowledgeGraphViewer } from './components/KnowledgeGraphViewer';
import { EntityExtractionTab } from './components/EntityExtractionTab';
import { RelationExtractionTab } from './components/RelationExtractionTab';
import { SemanticSearchTab } from './components/SemanticSearchTab';
import { CrossDomainMapperTab } from './components/CrossDomainMapperTab';
import { Layers, ShieldCheck, Database, Cpu } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('graph');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace Area */}
      <main className="flex-1 pb-12">
        {activeTab === 'graph' && <KnowledgeGraphViewer />}
        {activeTab === 'entity' && <EntityExtractionTab />}
        {activeTab === 'relation' && <RelationExtractionTab />}
        {activeTab === 'search' && <SemanticSearchTab />}
        {activeTab === 'mapper' && <CrossDomainMapperTab />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-slate-700">Cross-Domain Knowledge Mapping Engine</span>
            <span>•</span>
            <span>Academic Research Project & Graph Neural Modeling</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 text-slate-600">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Pipeline Verified</span>
            </span>
            <span className="flex items-center space-x-1 text-slate-600">
              <Cpu className="w-3.5 h-3.5 text-indigo-600" />
              <span>GNN Engine Active</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
