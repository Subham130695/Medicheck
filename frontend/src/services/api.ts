import axios from 'axios';
import type { AxiosResponse, AxiosError } from 'axios';

// API Configuration
const API_BASE_URL = 'http://localhost:3001';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// New AnalysisResult structure from backend
export interface ExtractedSymptom {
  term: string;
  bodyPart?: string;
  descriptor?: string;
  duration?: string;
  severity?: string;
  associatedFactors?: string[];
}

export interface ScoredCondition {
  name: string;
  score: number;
  probability: number;
  matchedSymptoms: string[];
  demographicAdjustment?: number;
  confidence: number;
}

export interface RiskAnalysis {
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  emergencyKeywords: string[];
  symptomClusters: string[][];
  severity?: string;
}

export interface Recommendation {
  text: string;
  forCondition?: string;
}

export interface AnalysisResult {
  extractedSymptoms: ExtractedSymptom[];
  possibleConditions: ScoredCondition[];
  riskAssessment: RiskAnalysis;
  recommendations: Recommendation[];
  confidence: number;
  requiresImmediateAttention: boolean;
}

export interface AnalyzeSymptomsRequest {
  symptoms: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  medicalHistory?: string[];
}

export interface AnalyzeSymptomsResponse {
  success: boolean;
  analysis: AnalysisResult;
  message?: string;
}

export interface ErrorResponse {
  success: false;
  error: string;
  message: string;
  timestamp: string;
}

export interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  uptime: number;
  version: string;
  environment: string;
}

// Error handling wrapper
const handleApiError = (error: AxiosError): string => {
  if (error.response) {
    // Server responded with error status
    const errorData = error.response.data as ErrorResponse;
    return errorData?.message || `Server error: ${error.response.status}`;
  } else if (error.request) {
    // Network error
    return 'Network error: Unable to connect to the server. Please check your internet connection.';
  } else {
    // Other error
    return 'An unexpected error occurred. Please try again.';
  }
};

// API Functions
export const api = {
  // Health check
  async checkHealth(): Promise<HealthCheckResponse> {
    try {
      const response: AxiosResponse<HealthCheckResponse> = await apiClient.get('/health');
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error as AxiosError));
    }
  },

  // Analyze symptoms
  async analyzeSymptoms(request: AnalyzeSymptomsRequest): Promise<AnalyzeSymptomsResponse> {
    try {
      const response: AxiosResponse<AnalyzeSymptomsResponse> = await apiClient.post(
        '/api/analyze-symptoms',
        request
      );
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error as AxiosError));
    }
  },

  // Get API info
  async getApiInfo(): Promise<any> {
    try {
      const response = await apiClient.get('/');
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error as AxiosError));
    }
  },
};

// Export the axios instance for direct use if needed
export default apiClient; 