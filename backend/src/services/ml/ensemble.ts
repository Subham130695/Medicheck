import fs from 'fs';
import path from 'path';
import { analyzeSeverity } from './severityAnalyzer';
import { adjustForDemographics, DemographicInfo } from './demographicAnalyzer';
import { calculateConfidence } from './confidenceCalculator';

export interface AnalysisInput {
  symptoms: string[];
  age?: number;
  gender?: string;
  history?: string[];
}

export interface AnalysisResult {
  condition: string;
  score: number;
  model: string;
  severity?: number;
  confidence?: number;
  reliability?: string;
}

// Load the medical knowledge base
const kbPath = path.join(__dirname, '../../data/medical-kb.json');
const kb = JSON.parse(fs.readFileSync(kbPath, 'utf-8'));

// Rule-based system: match symptoms to conditions
function ruleBasedModel(input: AnalysisInput): AnalysisResult[] {
  return kb.conditions.map((cond: any) => {
    const matchCount = cond.symptoms.filter((s: string) => input.symptoms.map(x => x.toLowerCase()).includes(s.toLowerCase())).length;
    const score = matchCount / cond.symptoms.length;
    return { condition: cond.name, score, model: 'rule' };
  }).filter((r: AnalysisResult) => r.score > 0);
}

// Statistical model: use probability field
function statisticalModel(input: AnalysisInput): AnalysisResult[] {
  return kb.conditions.map((cond: any) => {
    const matchCount = cond.symptoms.filter((s: string) => input.symptoms.map(x => x.toLowerCase()).includes(s.toLowerCase())).length;
    const score = matchCount > 0 ? cond.probability : 0;
    return { condition: cond.name, score, model: 'statistical' };
  }).filter((r: AnalysisResult) => r.score > 0);
}

// Pattern recognition: cluster match (at least 2 symptoms in cluster)
function patternRecognitionModel(input: AnalysisInput): AnalysisResult[] {
  return kb.conditions.map((cond: any) => {
    const matchCount = cond.symptoms.filter((s: string) => input.symptoms.map(x => x.toLowerCase()).includes(s.toLowerCase())).length;
    const score = matchCount >= 2 ? 0.7 : 0;
    return { condition: cond.name, score, model: 'pattern' };
  }).filter((r: AnalysisResult) => r.score > 0);
}

// Weighted voting system for final results
export function ensembleAnalyze(input: AnalysisInput): AnalysisResult[] {
  const results = [
    ...ruleBasedModel(input),
    ...statisticalModel(input),
    ...patternRecognitionModel(input),
  ];
  // Combine by condition, sum weighted scores (weights can be tuned)
  const weights: Record<string, number> = { rule: 0.5, statistical: 0.3, pattern: 0.2 };
  const combined: Record<string, { score: number; models: string[]; baseScores: number[] }> = {};
  for (const r of results) {
    if (!combined[r.condition]) combined[r.condition] = { score: 0, models: [], baseScores: [] };
    combined[r.condition]!.score += r.score * (weights[r.model] || 0.1);
    combined[r.condition]!.models.push(r.model);
    combined[r.condition]!.baseScores.push(r.score);
  }
  // Integrate severity and demographic modules
  return Object.entries(combined).map(([condition, { score, models, baseScores }]) => {
    const cond = kb.conditions.find((c: any) => c.name === condition);
    // Fix: DemographicInfo properties should allow undefined
    const demo: DemographicInfo = { age: input.age ?? undefined, gender: input.gender ?? undefined };
    const severity = analyzeSeverity(input.symptoms.join(' '));
    // Only adjust for demographics if cond is defined
    const demoScore = cond ? adjustForDemographics(condition, score, demo) : score;
    const { confidence, reliability } = calculateConfidence(baseScores, severity, demoScore);
    return {
      condition,
      score: demoScore,
      model: models.join(','),
      severity,
      confidence,
      reliability
    };
  }).sort((a, b) => b.score - a.score);
} 