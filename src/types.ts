export type TabType = 'graph' | 'entity' | 'relation' | 'search' | 'mapper';

export interface NodeItem {
  id: string;
  label: string;
  group?: string;
  color?: string;
  size?: number;
  domain?: string;
  properties?: Record<string, any>;
}

export interface EdgeItem {
  id?: string;
  from: string;
  to: string;
  label: string;
  width?: number;
  arrows?: string;
  domain?: string;
}

export interface KnowledgeGraphData {
  nodes: NodeItem[];
  edges: EdgeItem[];
}

export interface EntityResult {
  text: string;
  type: 'PERSON' | 'ORG' | 'GPE' | 'TECH' | 'CONCEPT' | 'DATE' | 'METRIC';
  start: number;
  end: number;
  confidence: number;
}

export interface RelationResult {
  subject: string;
  relation: string;
  object: string;
  confidence: number;
  domain: string;
}

export interface SearchResultItem {
  id: string;
  title: string;
  snippet: string;
  domain: string;
  similarityScore: number;
  keyConcepts: string[];
}
