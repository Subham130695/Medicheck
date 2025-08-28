// Risk Level Enum
export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  EMERGENCY = 'EMERGENCY'
}

// Condition Result Interface
export interface ConditionResult {
  name: string;
  probability: number; // 0.0 to 1.0
  description: string;
  symptoms: string[];
  riskLevel: RiskLevel;
  recommendations: string[];
}

// Symptom Analysis Interface
export interface SymptomAnalysis {
  riskLevel: RiskLevel;
  confidence: number; // 0.0 to 1.0
  conditions: ConditionResult[];
  recommendations: string[];
  disclaimer: string;
  analysisId: string;
  timestamp: string;
  symptoms: string;
}

// API Request Interface
export interface AnalyzeSymptomsRequest {
  symptoms: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  medicalHistory?: string[];
}

// API Response Interface
export interface AnalyzeSymptomsResponse {
  success: boolean;
  analysis: SymptomAnalysis;
  message?: string;
}

// Error Response Interface
export interface ErrorResponse {
  success: false;
  error: string;
  message: string;
  timestamp: string;
}

// Health Check Response
export interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  uptime: number;
  version: string;
  environment: string;
} 