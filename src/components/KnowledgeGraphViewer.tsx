import React, { useEffect, useRef, useState } from 'react';
import { Network as VisNetwork } from 'vis-network/dist/vis-network.min.js';
import { DataSet } from 'vis-data/esnext';
import { KnowledgeGraphData, NodeItem } from '../types';
import { 
  Network, 
  Download, 
  Info, 
  Search, 
  Layers, 
  RefreshCw, 
  Sliders, 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  Move, 
  Share2, 
  Check, 
  Sparkles,
  Compass,
  Eye,
  GitBranch,
  CircleDot
} from 'lucide-react';

export const KnowledgeGraphViewer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [domain, setDomain] = useState<string>('ai_neuroscience');
  const [graphData, setGraphData] = useState<KnowledgeGraphData | null>(null);
  const [selectedNode, setSelectedNode] = useState<NodeItem | null>(null);
  const [layoutMode, setLayoutMode] = useState<'force' | 'hierarchical' | 'static'>('force');
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'vibrant'>('light');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [physicsActive, setPhysicsActive] = useState<boolean>(true);
  const networkRef = useRef<VisNetwork | null>(null);

  const fetchGraph = async (selectedDomain: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/graph/sample/${selectedDomain}`);
      const data = await res.json();
      setGraphData(data);
      setSelectedNode(null);
    } catch (err) {
      console.error('Failed to load graph:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraph(domain);
  }, [domain]);

  useEffect(() => {
    if (!containerRef.current || !graphData) return;

    const isDark = themeMode === 'dark';
    const isVibrant = themeMode === 'vibrant';
    
    const fontColor = isDark ? '#f1f5f9' : isVibrant ? '#e0e7ff' : '#0f172a';
    const edgeColor = isDark ? '#475569' : isVibrant ? '#818cf8' : '#94a3b8';
    const edgeHighlight = isDark ? '#38bdf8' : isVibrant ? '#c084fc' : '#4f46e5';

    // Highlight searched node
    const nodesDataset = new DataSet(
      graphData.nodes.map(n => {
        const isMatched = searchTerm && n.label.toLowerCase().includes(searchTerm.toLowerCase());
        let nodeColor = n.color || '#3b82f6';

        if (isVibrant) {
          nodeColor = n.domain === 'AI' ? '#818cf8' : n.domain === 'Neuroscience' ? '#34d399' : '#f472b6';
        }

        return {
          id: n.id,
          label: n.label,
          color: {
            background: isMatched ? '#f59e0b' : nodeColor,
            border: isMatched ? '#b45309' : isDark ? '#334155' : '#ffffff',
            highlight: {
              background: '#ec4899',
              border: '#be185d'
            }
          },
          size: isMatched ? (n.size || 20) + 8 : (n.size || 20),
          font: {
            color: fontColor,
            size: 13,
            face: 'Plus Jakarta Sans',
            strokeWidth: isDark || isVibrant ? 0 : 2,
            strokeColor: '#ffffff'
          },
          borderWidth: 2,
          shadow: {
            enabled: true,
            color: 'rgba(0,0,0,0.15)',
            size: 8,
            x: 2,
            y: 2
          }
        };
      })
    );

    const edgesDataset = new DataSet(
      graphData.edges.map((e, index) => ({
        id: e.id || `edge-${index}`,
        from: e.from,
        to: e.to,
        label: e.label,
        arrows: e.arrows || 'to',
        color: { color: edgeColor, highlight: edgeHighlight, hover: edgeHighlight },
        font: {
          size: 10,
          align: 'middle',
          color: isDark ? '#94a3b8' : '#64748b',
          background: isDark ? '#1e293b' : isVibrant ? '#1e1b4b' : '#ffffff',
          strokeWidth: 0
        },
        width: 1.5,
        smooth: { type: 'continuous' }
      }))
    );

    const data = { nodes: nodesDataset, edges: edgesDataset };
    
    let layoutOptions: any = {};
    let physicsOptions: any = {
      enabled: physicsActive && layoutMode !== 'hierarchical',
      barnesHut: {
        gravitationalConstant: -2400,
        centralGravity: 0.25,
        springLength: 110,
        springConstant: 0.04,
        damping: 0.09,
      }
    };

    if (layoutMode === 'hierarchical') {
      layoutOptions = {
        hierarchical: {
          enabled: true,
          levelSeparation: 130,
          nodeSpacing: 160,
          treeSpacing: 220,
          direction: 'UD',
          sortMethod: 'directed',
        }
      };
      physicsOptions = false;
    } else if (layoutMode === 'static') {
      physicsOptions = false;
    }

    const options = {
      nodes: {
        shape: 'dot',
        scaling: { min: 14, max: 36 },
      },
      layout: layoutOptions,
      physics: physicsOptions,
      interaction: {
        hover: true,
        tooltipDelay: 150,
        zoomView: true,
        dragView: true,
        navigationButtons: false,
      },
    };

    const network = new VisNetwork(containerRef.current, data, options);
    networkRef.current = network;

    network.on('click', (params) => {
      if (params.nodes.length > 0) {
        const nodeId = params.nodes[0];
        const found = graphData.nodes.find(n => n.id === nodeId);
        setSelectedNode(found || null);
      } else {
        setSelectedNode(null);
      }
    });

    return () => {
      network.destroy();
    };
  }, [graphData, layoutMode, themeMode, searchTerm, physicsActive]);

  // Controls helpers
  const handleZoomIn = () => {
    if (!networkRef.current) return;
    const scale = networkRef.current.getScale();
    networkRef.current.moveTo({ scale: scale * 1.3, animation: { duration: 300 } });
  };

  const handleZoomOut = () => {
    if (!networkRef.current) return;
    const scale = networkRef.current.getScale();
    networkRef.current.moveTo({ scale: scale * 0.7, animation: { duration: 300 } });
  };

  const handleFitScreen = () => {
    if (!networkRef.current) return;
    networkRef.current.fit({ animation: { duration: 500 } });
  };

  const handleExport = () => {
    if (!graphData) return;
    const blob = new Blob([JSON.stringify(graphData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `knowledge-graph-${domain}.json`;
    a.click();
  };

  // Connected relations for selected node
  const connectedEdges = selectedNode && graphData
    ? graphData.edges.filter(e => e.from === selectedNode.id || e.to === selectedNode.id)
    : [];

  const domainsInGraph = graphData
    ? Array.from(new Set(graphData.nodes.map(n => n.domain || 'General')))
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header & Domain Switcher */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Interactive Knowledge Graph Explorer</h2>
            <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100">
              Live Topology
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Navigate cross-domain mappings, directional associations, and emergent conceptual links.
          </p>
        </div>

        {/* Domain Selection Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:inline">Domain:</span>
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/60">
            <button
              onClick={() => setDomain('ai_neuroscience')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                domain === 'ai_neuroscience'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              AI & Neuroscience
            </button>
            <button
              onClick={() => setDomain('fintech_ai')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                domain === 'fintech_ai'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FinTech & AI
            </button>
            <button
              onClick={() => setDomain('biomedicine')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                domain === 'biomedicine'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Biomedicine
            </button>
          </div>

          <button
            onClick={handleExport}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/80 rounded-xl text-xs font-semibold shadow-xs transition"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export Graph</span>
          </button>
        </div>
      </div>

      {/* Main Workbench: Graph Canvas & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Cols: Visualizer Canvas */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden relative">
            {/* Top Canvas Bar */}
            <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap justify-between items-center gap-2 pointer-events-none">
              {/* Search filter in canvas */}
              <div className="pointer-events-auto flex items-center bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-xs space-x-2">
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter nodes in graph..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="text-xs bg-transparent focus:outline-none text-slate-800 placeholder-slate-400 w-36 sm:w-48"
                />
                {searchTerm && (
                  <button onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-slate-600 text-xs">
                    ×
                  </button>
                )}
              </div>

              {/* Canvas Action Bar */}
              <div className="pointer-events-auto flex items-center bg-white/90 backdrop-blur-md p-1 rounded-xl border border-slate-200/80 shadow-xs space-x-1">
                <button
                  onClick={handleZoomIn}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleFitScreen}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                  title="Fit to Screen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPhysicsActive(!physicsActive)}
                  className={`p-1.5 rounded-lg transition ${
                    physicsActive ? 'bg-emerald-50 text-emerald-700' : 'hover:bg-slate-100 text-slate-400'
                  }`}
                  title={physicsActive ? 'Physics Active' : 'Physics Paused'}
                >
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Canvas Element */}
            {loading ? (
              <div className="h-[620px] flex flex-col items-center justify-center text-slate-400 space-y-3 bg-slate-50/50">
                <RefreshCw className="w-8 h-8 animate-spin text-indigo-600" />
                <span className="text-sm font-medium">Constructing graph ontology...</span>
              </div>
            ) : (
              <div
                ref={containerRef}
                className={`w-full h-[620px] transition-colors duration-300 ${
                  themeMode === 'dark'
                    ? 'bg-slate-950'
                    : themeMode === 'vibrant'
                    ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900'
                    : 'bg-slate-50/60'
                }`}
              />
            )}

            {/* Bottom Domain Legend Bar */}
            <div className="px-5 py-3 bg-white/95 border-t border-slate-100 flex flex-wrap justify-between items-center gap-3 text-xs">
              <div className="flex items-center space-x-4">
                <span className="font-semibold text-slate-500 uppercase tracking-wider text-[11px]">Domains in View:</span>
                <div className="flex items-center space-x-3">
                  {domainsInGraph.map((d) => (
                    <div key={d} className="flex items-center space-x-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          backgroundColor:
                            d === 'AI' ? '#3b82f6' : d === 'Neuroscience' ? '#10b981' : d === 'FinTech' ? '#8b5cf6' : d === 'Biology' ? '#ec4899' : '#f59e0b'
                        }}
                      />
                      <span className="font-medium text-slate-700">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-slate-400 font-mono text-[11px]">
                {graphData?.nodes.length || 0} Entities • {graphData?.edges.length || 0} Relationships
              </div>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Inspector & Display Controls */}
        <div className="lg:col-span-4 space-y-6">
          {/* Display & Layout Controls Panel */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <Sliders className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Display Controls</h3>
            </div>

            {/* Layout Algorithm */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Layout Engine
              </label>
              <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setLayoutMode('force')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                    layoutMode === 'force'
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Force
                </button>
                <button
                  onClick={() => setLayoutMode('hierarchical')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                    layoutMode === 'hierarchical'
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Hierarchy
                </button>
                <button
                  onClick={() => setLayoutMode('static')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                    layoutMode === 'static'
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Static
                </button>
              </div>
            </div>

            {/* Visual Color Theme */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Visual Theme
              </label>
              <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setThemeMode('light')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                    themeMode === 'light'
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Clean Light
                </button>
                <button
                  onClick={() => setThemeMode('dark')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                    themeMode === 'dark'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Obsidian
                </button>
                <button
                  onClick={() => setThemeMode('vibrant')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                    themeMode === 'vibrant'
                      ? 'bg-indigo-950 text-indigo-200 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Vibrant
                </button>
              </div>
            </div>
          </div>

          {/* Node Inspector Panel */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Info className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Node Inspector</h3>
              </div>
              {selectedNode && (
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-md uppercase">
                  Active
                </span>
              )}
            </div>

            {selectedNode ? (
              <div className="space-y-4">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Entity Concept</span>
                  <h4 className="text-base font-bold text-slate-900 mt-0.5">{selectedNode.label}</h4>
                  <div className="mt-2 flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-100/80 text-indigo-800 border border-indigo-200/60">
                      {selectedNode.domain || 'Interdisciplinary'}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">Weight: {selectedNode.size || 20}</span>
                  </div>
                </div>

                {/* Connected Relationships */}
                <div>
                  <h5 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                    <GitBranch className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Linked Relations ({connectedEdges.length})</span>
                  </h5>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {connectedEdges.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">No direct edges detected.</p>
                    ) : (
                      connectedEdges.map((edge, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 bg-slate-50/80 rounded-lg border border-slate-100 text-xs flex flex-col space-y-1"
                        >
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span className="font-semibold text-slate-700">{edge.from}</span>
                            <span className="font-mono text-indigo-600 uppercase font-semibold">[{edge.label}]</span>
                            <span className="font-semibold text-slate-700">{edge.to}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 text-slate-400 space-y-2">
                <CircleDot className="w-10 h-10 mx-auto text-slate-300 stroke-[1.5]" />
                <p className="text-xs text-slate-500 max-w-[220px] mx-auto leading-relaxed">
                  Click any node in the graph to inspect structural dependencies and cross-domain bridges.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
