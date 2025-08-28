import { Router, Request, Response } from 'express';
import { AnalysisPipeline } from '../services/ml/analysisPipeline';
import { OpenAIService } from '../services/ai/openaiService';
import { AnalyzeSymptomsRequest, ErrorResponse } from '../models';

const router = Router();

/**
 * POST /api/analyze-symptoms
 * Analyze symptoms and return structured results (NLP/ML engine)
 */
router.post('/analyze-symptoms', async (req: Request, res: Response) => {
  try {
    const { symptoms, age, gender, medicalHistory } = req.body;

    // Input validation
    if (!symptoms || typeof symptoms !== 'string') {
      const errorResponse: ErrorResponse = {
        success: false,
        error: 'VALIDATION_ERROR',
        message: 'Symptoms description is required and must be a string',
        timestamp: new Date().toISOString()
      };
      return res.status(400).json(errorResponse);
    }
    const sanitizedSymptoms = symptoms.trim();
    if (sanitizedSymptoms.length < 3) {
      const errorResponse: ErrorResponse = {
        success: false,
        error: 'VALIDATION_ERROR',
        message: 'Symptoms description must be at least 3 characters long',
        timestamp: new Date().toISOString()
      };
      return res.status(400).json(errorResponse);
    }
    if (sanitizedSymptoms.length > 1000) {
      const errorResponse: ErrorResponse = {
        success: false,
        error: 'VALIDATION_ERROR',
        message: 'Symptoms description must be less than 1000 characters',
        timestamp: new Date().toISOString()
      };
      return res.status(400).json(errorResponse);
    }
    if (age !== undefined) {
      if (typeof age !== 'number' || age < 0 || age > 150) {
        const errorResponse: ErrorResponse = {
          success: false,
          error: 'VALIDATION_ERROR',
          message: 'Age must be a number between 0 and 150',
          timestamp: new Date().toISOString()
        };
        return res.status(400).json(errorResponse);
      }
    }
    if (gender !== undefined) {
      if (!['male', 'female', 'other'].includes(gender)) {
        const errorResponse: ErrorResponse = {
          success: false,
          error: 'VALIDATION_ERROR',
          message: 'Gender must be one of: male, female, other',
          timestamp: new Date().toISOString()
        };
        return res.status(400).json(errorResponse);
      }
    }
    if (medicalHistory !== undefined) {
      if (!Array.isArray(medicalHistory) && typeof medicalHistory !== 'string') {
        const errorResponse: ErrorResponse = {
          success: false,
          error: 'VALIDATION_ERROR',
          message: 'Medical history must be an array of strings or a comma-separated string',
          timestamp: new Date().toISOString()
        };
        return res.status(400).json(errorResponse);
      }
    }

    // Try OpenAI analysis first, fallback to local ML analysis
    let analysis;
    let analysisSource = 'local';
    
    try {
      const aiRequest: any = {
        symptoms: sanitizedSymptoms,
        age,
        gender
      };
      
      if (medicalHistory) {
        aiRequest.medicalHistory = typeof medicalHistory === 'string' ? medicalHistory : Array.isArray(medicalHistory) ? medicalHistory.join(', ') : '';
      }
      
      const aiResult = await OpenAIService.analyzeSymptoms(aiRequest);
      
      // Convert OpenAI result to our standard format
      analysis = {
        extractedSymptoms: [],
        possibleConditions: aiResult.possibleConditions.map(condition => ({
          name: condition.name,
          score: condition.confidence / 100,
          probability: condition.confidence / 100,
          matchedSymptoms: [],
          demographicAdjustment: undefined,
          confidence: condition.confidence / 100
        })),
        riskAssessment: {
          riskLevel: aiResult.riskLevel.toUpperCase(),
          emergencyKeywords: [],
          symptomClusters: [],
          severity: undefined
        },
        recommendations: aiResult.recommendations.map(rec => ({ text: rec })),
        confidence: aiResult.possibleConditions.length > 0 ? Math.max(...aiResult.possibleConditions.map(c => c.confidence)) / 100 : 0.1,
        requiresImmediateAttention: aiResult.requiresImmediateAttention
      };
      
      analysisSource = 'ai';
      
    } catch (aiError) {
      console.log('AI analysis failed, using local ML analysis as fallback:', aiError);
      
      // Use local ML analysis pipeline as fallback instead of generic fallback
      try {
        const localResult = AnalysisPipeline.analyze(sanitizedSymptoms, { age, gender });
        
        // Convert local ML result to our standard format
        analysis = {
          extractedSymptoms: localResult.extractedSymptoms,
          possibleConditions: localResult.possibleConditions.map(condition => ({
            name: condition.name,
            score: condition.score,
            probability: condition.probability,
            matchedSymptoms: condition.matchedSymptoms,
            demographicAdjustment: condition.demographicAdjustment,
            confidence: condition.confidence
          })),
          riskAssessment: {
            riskLevel: localResult.riskAssessment.riskLevel,
            emergencyKeywords: localResult.riskAssessment.emergencyKeywords,
            symptomClusters: localResult.riskAssessment.symptomClusters,
            severity: localResult.riskAssessment.severity
          },
          recommendations: localResult.recommendations.length > 0 ? localResult.recommendations : [
            { text: 'Consult a healthcare professional for proper diagnosis' },
            { text: 'Monitor symptoms and note any changes' },
            { text: 'Avoid self-medication without medical advice' }
          ],
          confidence: localResult.confidence,
          requiresImmediateAttention: localResult.requiresImmediateAttention
        };
        
        analysisSource = 'local-ml';
        
      } catch (localError) {
        console.log('Local ML analysis also failed, using enhanced fallback:', localError);
        
        // Final fallback: Use enhanced symptom-specific analysis
        const fallbackResult = OpenAIService.getFallbackAnalysis(sanitizedSymptoms);
        
        // Convert fallback result to our standard format
        analysis = {
          extractedSymptoms: [],
          possibleConditions: fallbackResult.possibleConditions.map(condition => ({
            name: condition.name,
            score: condition.confidence / 100,
            probability: condition.confidence / 100,
            matchedSymptoms: [],
            demographicAdjustment: undefined,
            confidence: condition.confidence / 100
          })),
          riskAssessment: {
            riskLevel: fallbackResult.riskLevel.toUpperCase(),
            emergencyKeywords: [],
            symptomClusters: [],
            severity: undefined
          },
          recommendations: fallbackResult.recommendations.map(rec => ({ text: rec })),
          confidence: fallbackResult.possibleConditions.length > 0 ? Math.max(...fallbackResult.possibleConditions.map(c => c.confidence)) / 100 : 0.1,
          requiresImmediateAttention: fallbackResult.requiresImmediateAttention
        };
        
        analysisSource = 'enhanced-fallback';
      }
    }

    return res.status(200).json({
      success: true,
      analysis,
      analysisSource,
      message: `Symptoms analyzed successfully (${analysisSource === 'ai' ? 'AI-powered' : analysisSource === 'local-ml' ? 'local ML engine' : 'enhanced fallback'})`
    });
  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    const errorResponse: ErrorResponse = {
      success: false,
      error: 'INTERNAL_SERVER_ERROR',
      message: 'An error occurred while analyzing symptoms',
      timestamp: new Date().toISOString()
    };
    return res.status(500).json(errorResponse);
  }
});

/**
 * GET /api/symptoms/health
 * Health check endpoint for symptoms service
 */
router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'healthy',
    service: 'symptoms-analyzer',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

export default router; 