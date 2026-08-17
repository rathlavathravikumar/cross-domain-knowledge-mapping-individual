import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Initialize Gemini SDK lazily if key exists
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

// Sample Knowledge Graphs across domains
const sampleGraphs: Record<string, any> = {
  ai_neuroscience: {
    nodes: [
      { id: "Artificial Neural Networks", label: "Artificial Neural Networks", domain: "AI", color: "#3b82f6", size: 25 },
      { id: "Biological Brain", label: "Biological Brain", domain: "Neuroscience", color: "#10b981", size: 25 },
      { id: "Backpropagation", label: "Backpropagation", domain: "AI", color: "#3b82f6", size: 18 },
      { id: "Synaptic Plasticity", label: "Synaptic Plasticity", domain: "Neuroscience", color: "#10b981", size: 18 },
      { id: "Deep Learning", label: "Deep Learning", domain: "AI", color: "#3b82f6", size: 22 },
      { id: "Neuron Activation", label: "Neuron Activation", domain: "Neuroscience", color: "#10b981", size: 20 },
      { id: "Attention Mechanism", label: "Attention Mechanism", domain: "AI", color: "#3b82f6", size: 20 },
      { id: "Working Memory", label: "Working Memory", domain: "Neuroscience", color: "#10b981", size: 20 },
    ],
    edges: [
      { from: "Artificial Neural Networks", to: "Biological Brain", label: "inspired_by", arrows: "to" },
      { from: "Backpropagation", to: "Synaptic Plasticity", label: "analogous_to", arrows: "to" },
      { from: "Deep Learning", to: "Artificial Neural Networks", label: "subset_of", arrows: "to" },
      { from: "Neuron Activation", to: "Synaptic Plasticity", label: "drives", arrows: "to" },
      { from: "Attention Mechanism", to: "Working Memory", label: "models", arrows: "to" },
      { from: "Deep Learning", to: "Attention Mechanism", label: "utilizes", arrows: "to" },
    ]
  },
  fintech_ai: {
    nodes: [
      { id: "Algorithmic Trading", label: "Algorithmic Trading", domain: "FinTech", color: "#8b5cf6", size: 25 },
      { id: "Reinforcement Learning", label: "Reinforcement Learning", domain: "AI", color: "#3b82f6", size: 25 },
      { id: "Risk Management", label: "Risk Management", domain: "FinTech", color: "#8b5cf6", size: 20 },
      { id: "Monte Carlo Simulation", label: "Monte Carlo Simulation", domain: "Statistics", color: "#f59e0b", size: 20 },
      { id: "Fraud Detection", label: "Fraud Detection", domain: "FinTech", color: "#8b5cf6", size: 22 },
      { id: "Graph Neural Networks", label: "Graph Neural Networks", domain: "AI", color: "#3b82f6", size: 20 },
    ],
    edges: [
      { from: "Algorithmic Trading", to: "Reinforcement Learning", label: "powered_by", arrows: "to" },
      { from: "Risk Management", to: "Monte Carlo Simulation", label: "uses", arrows: "to" },
      { from: "Fraud Detection", to: "Graph Neural Networks", label: "implemented_via", arrows: "to" },
      { from: "Algorithmic Trading", to: "Risk Management", label: "requires", arrows: "to" },
    ]
  },
  biomedicine: {
    nodes: [
      { id: "AlphaFold", label: "AlphaFold", domain: "AI", color: "#3b82f6", size: 28 },
      { id: "Protein Folding", label: "Protein Folding", domain: "Biology", color: "#ec4899", size: 28 },
      { id: "Drug Discovery", label: "Drug Discovery", domain: "Medicine", color: "#14b8a6", size: 25 },
      { id: "Amino Acid Sequence", label: "Amino Acid Sequence", domain: "Biology", color: "#ec4899", size: 20 },
      { id: "Transformer Architecture", label: "Transformer Architecture", domain: "AI", color: "#3b82f6", size: 22 },
    ],
    edges: [
      { from: "AlphaFold", to: "Protein Folding", label: "solves", arrows: "to" },
      { from: "Protein Folding", to: "Drug Discovery", label: "accelerates", arrows: "to" },
      { from: "AlphaFold", to: "Transformer Architecture", label: "built_upon", arrows: "to" },
      { from: "Protein Folding", to: "Amino Acid Sequence", label: "derived_from", arrows: "to" },
    ]
  }
};

// API: Get sample graphs
app.get("/api/graph/sample/:domain", (req, res) => {
  const domain = req.params.domain;
  const graph = sampleGraphs[domain] || sampleGraphs.ai_neuroscience;
  res.json(graph);
});

// API: Extract Entities (NER)
app.post("/api/nlp/extract-entities", async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const ai = getGeminiClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: `Extract named entities from the following text in JSON array format. Each object must have fields: text (string), type (one of PERSON, ORG, GPE, TECH, CONCEPT, DATE, METRIC), start (number), end (number), confidence (number between 0 and 1). Text: "${text}"`,
        config: { responseMimeType: "application/json" }
      });
      const parsed = JSON.parse(response.text || "[]");
      return res.json(parsed);
    } catch (err) {
      console.error("Gemini NER error, falling back to rule-based:", err);
    }
  }

  // Fallback rule-based mock NER extraction
  const entities = [];
  const words = text.split(/\s+/);
  const techKeywords = ["Transformer", "AlphaFold", "PyTorch", "TensorFlow", "Neural", "Python", "API", "GNN", "Algorithm"];
  const orgKeywords = ["Google", "DeepMind", "OpenAI", "Microsoft", "MIT", "Stanford", "FDA"];
  
  let currentIndex = 0;
  for (const word of words) {
    const cleanWord = word.replace(/[^a-zA-Z]/g, "");
    const start = text.indexOf(word, currentIndex);
    const end = start + word.length;
    currentIndex = end;

    if (cleanWord.length > 3) {
      if (techKeywords.includes(cleanWord)) {
        entities.push({ text: word, type: "TECH", start, end, confidence: 0.95 });
      } else if (orgKeywords.includes(cleanWord)) {
        entities.push({ text: word, type: "ORG", start, end, confidence: 0.92 });
      } else if (cleanWord[0] === cleanWord[0].toUpperCase() && cleanWord.toLowerCase() !== cleanWord) {
        entities.push({ text: word, type: "CONCEPT", start, end, confidence: 0.85 });
      }
    }
  }

  if (entities.length === 0) {
    entities.push({ text: "Artificial Intelligence", type: "TECH", start: 0, end: 23, confidence: 0.90 });
    entities.push({ text: "Knowledge Graph", type: "CONCEPT", start: 25, end: 40, confidence: 0.88 });
  }

  res.json(entities);
});

// API: Extract Relations
app.post("/api/nlp/extract-relations", async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const ai = getGeminiClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: `Extract relationship triplets (Subject, Relation, Object, Confidence, Domain) from the following text in JSON array format. Each item must have: subject (string), relation (string), object (string), confidence (number), domain (string). Text: "${text}"`,
        config: { responseMimeType: "application/json" }
      });
      const parsed = JSON.parse(response.text || "[]");
      return res.json(parsed);
    } catch (err) {
      console.error("Gemini Relation error, falling back:", err);
    }
  }

  // Fallback relations
  const relations = [
    { subject: "Deep Learning", relation: "subset_of", object: "Artificial Intelligence", confidence: 0.96, domain: "AI" },
    { subject: "AlphaFold", relation: "solves", object: "Protein Folding", confidence: 0.94, domain: "Biomedicine" },
    { subject: "Graph Neural Networks", relation: "applied_to", object: "Knowledge Mapping", confidence: 0.91, domain: "NLP" }
  ];

  res.json(relations);
});

// API: Semantic Search
const corpusDocuments = [
  { id: "doc-1", title: "Cross-Domain Knowledge Mapping via Graph Neural Networks", snippet: "Using GNNs to bridge concepts between neuroscience and artificial neural networks for enhanced architectural designs.", domain: "AI & Neuroscience", similarityScore: 0.94, keyConcepts: ["GNN", "Neuroscience", "Neural Networks"] },
  { id: "doc-2", title: "AlphaFold and the Protein Structure Revolution", snippet: "Revolutionary deep learning models predicting 3D structures of proteins, accelerating drug discovery pipelines.", domain: "Biomedicine", similarityScore: 0.89, keyConcepts: ["AlphaFold", "Protein Folding", "Drug Discovery"] },
  { id: "doc-3", title: "Algorithmic Trading powered by Deep Reinforcement Learning", snippet: "Applying policy gradient methods to optimize portfolio risk management and high-frequency execution strategies.", domain: "FinTech", similarityScore: 0.85, keyConcepts: ["Reinforcement Learning", "Algorithmic Trading", "Risk Management"] },
  { id: "doc-4", title: "Named Entity Recognition in Multi-Domain Corpora", snippet: "Advanced NER pipelines utilizing transformer models to extract biomedical and financial entities with high precision.", domain: "NLP", similarityScore: 0.81, keyConcepts: ["NER", "Transformers", "Corpus Analysis"] }
];

app.post("/api/nlp/semantic-search", async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.json(corpusDocuments);
  }

  const q = query.toLowerCase();
  const scored = corpusDocuments.map(doc => {
    let score = doc.similarityScore;
    if (doc.title.toLowerCase().includes(q) || doc.snippet.toLowerCase().includes(q) || doc.domain.toLowerCase().includes(q)) {
      score = Math.min(0.99, score + 0.1);
    }
    return { ...doc, similarityScore: Number(score.toFixed(2)) };
  }).sort((a, b) => b.similarityScore - a.similarityScore);

  res.json(scored);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
