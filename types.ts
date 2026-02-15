export interface AnalysisItem {
  id: string;
  title: string;
  description: string;
  type: 'problem' | 'strength' | 'insight' | 'rule';
  points?: string[];
}

export interface StrategyItem {
  id: string;
  category: 'fix' | 'hypothesis';
  action: string;
  mechanism: string;
  expectation: string;
  metric: string;
  impactLevel: 'low' | 'medium' | 'high';
}

export enum SectionType {
  FIX = 'Fix Problems',
  TEST = 'Test Hypotheses'
}