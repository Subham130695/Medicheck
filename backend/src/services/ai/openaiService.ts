import fetch from 'node-fetch';

export interface OpenAIAnalysisRequest {
  symptoms: string;
  age?: number;
  gender?: string;
  medicalHistory?: string;
}

// Add proper type definition for OpenAI API response
interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

export interface OpenAIAnalysisResult {
  possibleConditions: Array<{
    name: string;
    confidence: number;
    severity: 'low' | 'medium' | 'high';
    description: string;
  }>;
  recommendations: string[];
  riskLevel: 'low' | 'medium' | 'high' | 'emergency';
  nextSteps: string;
  requiresImmediateAttention: boolean;
  analysisNotes: string;
}

export class OpenAIService {
  private static readonly BASE_URL = process.env.AI_API_BASE || 'https://api.openai.com/v1';
  private static readonly API_URL = `${OpenAIService.BASE_URL}/chat/completions`;
  private static readonly MODEL = process.env.AI_MODEL || 'gpt-3.5-turbo';
  private static readonly API_KEY = process.env.OPENAI_API_KEY;

  static async analyzeSymptoms(request: OpenAIAnalysisRequest): Promise<OpenAIAnalysisResult> {
    // Require API key only when using OpenAI's hosted API
    const isOpenAIProvider = this.BASE_URL.includes('openai.com');
    if (isOpenAIProvider && !this.API_KEY) {
      throw new Error('OpenAI API key not configured');
    }

    const prompt = this.buildAnalysisPrompt(request);
    
    try {
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(this.API_KEY ? { 'Authorization': `Bearer ${this.API_KEY}` } : {})
        },
        body: JSON.stringify({
          model: this.MODEL,
          messages: [
            {
              role: 'system',
              content: `You are a medical AI assistant that analyzes symptoms and provides preliminary health assessments. 
              You are NOT a doctor and cannot provide medical diagnosis. You provide educational information only.
              Always recommend consulting healthcare professionals for proper diagnosis.
              Respond in JSON format only.`
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 1500
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json() as OpenAIResponse;
      
      // Validate response structure
      if (!data?.choices?.[0]?.message?.content) {
        throw new Error('Invalid response structure from OpenAI API');
      }
      
      const content = data.choices[0].message.content;

      // Parse the JSON response
      const result = JSON.parse(content);
      
      // Validate and structure the response
      return this.validateAndStructureResult(result);
      
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw new Error('Failed to analyze symptoms with AI service');
    }
  }

  private static buildAnalysisPrompt(request: OpenAIAnalysisRequest): string {
    const { symptoms, age, gender, medicalHistory } = request;
    
    return `You are a highly specialized medical AI diagnostic assistant. Your task is to analyze symptoms and provide specific medical conditions with high accuracy.

PATIENT INFORMATION:
Symptoms: ${symptoms}
${age ? `Age: ${age}` : ''}
${gender ? `Gender: ${gender}` : ''}
${medicalHistory ? `Medical History: ${medicalHistory}` : ''}

CRITICAL INSTRUCTIONS:
- You MUST provide SPECIFIC medical condition names, NOT general categories
- You MUST analyze the symptoms thoroughly and consider multiple possible conditions
- You MUST provide detailed medical reasoning for each condition
- You MUST be medically accurate and evidence-based

REQUIRED JSON STRUCTURE:
{
  "possibleConditions": [
    {
      "name": "EXACT medical condition name (e.g., 'Hepatitis A', 'Gastritis', 'Angina Pectoris')",
      "confidence": number between 0-100,
      "severity": "low|medium|high",
      "description": "detailed medical explanation of why this specific condition is possible"
    }
  ],
  "recommendations": [
    "specific medical recommendation 1",
    "specific medical recommendation 2",
    "specific medical recommendation 3"
  ],
  "riskLevel": "low|medium|high|emergency",
  "nextSteps": "detailed next steps for the patient",
  "requiresImmediateAttention": true/false,
  "analysisNotes": "comprehensive medical analysis notes"
}

SPECIFIC EXAMPLES FOR COMMON SYMPTOMS:

1. "stomach pain and liver pain":
   - Hepatitis (viral or autoimmune)
   - Cholecystitis (gallbladder inflammation)
   - Gastritis (stomach inflammation)
   - Liver cirrhosis
   - Biliary tract disease

2. "chest pain and shortness of breath":
   - Angina pectoris
   - Myocardial infarction
   - Pneumonia
   - Pulmonary embolism
   - Pleurisy

3. "headache and fever":
   - Meningitis
   - Encephalitis
   - Viral infection
   - Bacterial infection
   - Sinusitis

4. "joint pain and fatigue":
   - Rheumatoid arthritis
   - Systemic lupus erythematosus
   - Fibromyalgia
   - Chronic fatigue syndrome
   - Autoimmune disorders

5. "abdominal pain and nausea":
   - Gastroenteritis
   - Peptic ulcer disease
   - Appendicitis
   - Irritable bowel syndrome
   - Food poisoning

MEDICAL ANALYSIS REQUIREMENTS:
- Provide 3-5 specific medical conditions
- Each condition must be a real medical diagnosis
- Include confidence levels based on symptom specificity
- Consider age and gender factors
- Assess risk level appropriately
- Provide evidence-based recommendations

DO NOT provide generic responses like "General Medical Evaluation Required". Instead, provide specific medical conditions that could explain the symptoms.`;
  }

  private static validateAndStructureResult(result: any): OpenAIAnalysisResult {
    // Validate required fields
    if (!result.possibleConditions || !Array.isArray(result.possibleConditions)) {
      throw new Error('Invalid response: possibleConditions must be an array');
    }

    if (!result.recommendations || !Array.isArray(result.recommendations)) {
      throw new Error('Invalid response: recommendations must be an array');
    }

    if (!result.riskLevel || !['low', 'medium', 'high', 'emergency'].includes(result.riskLevel)) {
      throw new Error('Invalid response: riskLevel must be low, medium, high, or emergency');
    }

    // Structure and validate the response
    return {
      possibleConditions: result.possibleConditions.map((condition: any) => ({
        name: condition.name || 'Unknown Condition',
        confidence: Math.min(100, Math.max(0, condition.confidence || 0)),
        severity: ['low', 'medium', 'high'].includes(condition.severity) ? condition.severity : 'low',
        description: condition.description || 'No description available'
      })),
      recommendations: result.recommendations.filter((rec: any) => typeof rec === 'string'),
      riskLevel: result.riskLevel,
      nextSteps: result.nextSteps || 'Consult a healthcare professional for proper diagnosis',
      requiresImmediateAttention: result.requiresImmediateAttention === true,
      analysisNotes: result.analysisNotes || 'Analysis completed'
    };
  }

  // Enhanced fallback method for when OpenAI is not available
  static getFallbackAnalysis(symptoms: string): OpenAIAnalysisResult {
    const lowerSymptoms = symptoms.toLowerCase();
    
    // Comprehensive symptom analysis as fallback
    let conditions = [];
    let riskLevel: 'low' | 'medium' | 'high' | 'emergency' = 'low';
    let requiresImmediateAttention = false;

    // Emergency conditions
    if (lowerSymptoms.includes('chest pain') || lowerSymptoms.includes('heart pain')) {
      conditions.push({
        name: 'Angina or Cardiac Issues',
        confidence: 75,
        severity: 'high' as const,
        description: 'Chest pain may indicate serious cardiac problems requiring immediate attention'
      });
      riskLevel = 'emergency';
      requiresImmediateAttention = true;
    }

    if (lowerSymptoms.includes('difficulty breathing') || lowerSymptoms.includes('shortness of breath')) {
      conditions.push({
        name: 'Respiratory Distress',
        confidence: 80,
        severity: 'high' as const,
        description: 'Breathing difficulties require immediate medical evaluation'
      });
      riskLevel = 'emergency';
      requiresImmediateAttention = true;
    }

    // Gastrointestinal conditions
    if (lowerSymptoms.includes('stomach') || lowerSymptoms.includes('abdominal') || lowerSymptoms.includes('belly')) {
      if (lowerSymptoms.includes('severe') || lowerSymptoms.includes('sharp')) {
        conditions.push({
          name: 'Acute Abdomen',
          confidence: 80,
          severity: 'high' as const,
          description: 'Severe abdominal pain may indicate appendicitis, perforation, or other serious conditions'
        });
        riskLevel = 'high';
      } else {
        conditions.push({
          name: 'Gastritis',
          confidence: 70,
          severity: 'medium' as const,
          description: 'Stomach inflammation causing pain and discomfort'
        });
        conditions.push({
          name: 'Peptic Ulcer Disease',
          confidence: 65,
          severity: 'medium' as const,
          description: 'Open sores in stomach lining causing pain'
        });
      }
    }

    // Liver conditions
    if (lowerSymptoms.includes('liver') || lowerSymptoms.includes('hepatic')) {
      conditions.push({
        name: 'Hepatitis',
        confidence: 75,
        severity: 'medium' as const,
        description: 'Liver inflammation causing pain and dysfunction'
      });
      conditions.push({
        name: 'Cholecystitis',
        confidence: 70,
        severity: 'medium' as const,
        description: 'Gallbladder inflammation causing abdominal pain'
      });
      riskLevel = 'medium';
    }

    // Neurological conditions
    if (lowerSymptoms.includes('headache') || lowerSymptoms.includes('migraine')) {
      if (lowerSymptoms.includes('severe') || lowerSymptoms.includes('thunderclap')) {
        conditions.push({
          name: 'Subarachnoid Hemorrhage',
          confidence: 85,
          severity: 'high' as const,
          description: 'Sudden severe headache may indicate bleeding in the brain'
        });
        riskLevel = 'emergency';
        requiresImmediateAttention = true;
      } else {
        conditions.push({
          name: 'Tension Headache',
          confidence: 65,
          severity: 'low' as const,
          description: 'Stress-related headache causing pressure and pain'
        });
        conditions.push({
          name: 'Migraine',
          confidence: 60,
          severity: 'medium' as const,
          description: 'Severe recurring headache with neurological symptoms'
        });
      }
    }

    if (lowerSymptoms.includes('dizziness') || lowerSymptoms.includes('vertigo')) {
      conditions.push({
        name: 'Vestibular Disorder',
        confidence: 65,
        severity: 'medium' as const,
        description: 'Dizziness may indicate inner ear problems, neurological issues, or cardiovascular conditions'
      });
    }

    // Musculoskeletal conditions
    if (lowerSymptoms.includes('joint pain') || lowerSymptoms.includes('arthritis')) {
      conditions.push({
        name: 'Rheumatological Condition',
        confidence: 70,
        severity: 'medium' as const,
        description: 'Joint pain may indicate arthritis, autoimmune disorders, or inflammatory conditions'
      });
    }

    if (lowerSymptoms.includes('back pain')) {
      if (lowerSymptoms.includes('severe') || lowerSymptoms.includes('radiating')) {
        conditions.push({
          name: 'Herniated Disc',
          confidence: 75,
          severity: 'high' as const,
          description: 'Severe back pain with radiation may indicate disc herniation'
        });
        riskLevel = 'high';
      } else {
        conditions.push({
          name: 'Musculoskeletal Disorder',
          confidence: 65,
          severity: 'medium' as const,
          description: 'Back pain may indicate disc problems, muscle strain, or spinal conditions'
        });
      }
    }

    // Respiratory conditions
    if (lowerSymptoms.includes('cough') || lowerSymptoms.includes('cold') || lowerSymptoms.includes('flu')) {
      conditions.push({
        name: 'Upper Respiratory Infection',
        confidence: 70,
        severity: 'low' as const,
        description: 'Viral infection affecting nose, throat, and airways'
      });
      conditions.push({
        name: 'Bronchitis',
        confidence: 65,
        severity: 'medium' as const,
        description: 'Inflammation of bronchial tubes causing cough'
      });
    }

    // Fever and infection
    if (lowerSymptoms.includes('fever') || lowerSymptoms.includes('infection')) {
      conditions.push({
        name: 'Infectious Disease',
        confidence: 70,
        severity: 'medium' as const,
        description: 'Fever may indicate bacterial or viral infection requiring medical evaluation'
      });
    }

    // Fatigue and general symptoms
    if (lowerSymptoms.includes('fatigue') || lowerSymptoms.includes('tiredness')) {
      conditions.push({
        name: 'Systemic Condition',
        confidence: 55,
        severity: 'low' as const,
        description: 'Fatigue may indicate various conditions including anemia, thyroid disorders, or chronic fatigue'
      });
    }

    // Muscle-specific conditions
    if (lowerSymptoms.includes('muscle') || lowerSymptoms.includes('cramp')) {
      conditions.push({
        name: 'Muscle Cramps',
        confidence: 70,
        severity: 'low' as const,
        description: 'Muscle cramps may be caused by dehydration, electrolyte imbalance, or overuse'
      });
      conditions.push({
        name: 'Muscle Strain',
        confidence: 65,
        severity: 'low' as const,
        description: 'Overstretching or tearing of muscle fibers causing pain and stiffness'
      });
    }

    // Skin conditions
    if (lowerSymptoms.includes('rash') || lowerSymptoms.includes('itching')) {
      conditions.push({
        name: 'Dermatological Condition',
        confidence: 70,
        severity: 'low' as const,
        description: 'Skin rash may indicate allergic reaction, infection, or inflammatory condition'
      });
    }

    // Urinary conditions
    if (lowerSymptoms.includes('urination') || lowerSymptoms.includes('bladder')) {
      conditions.push({
        name: 'Urinary Tract Infection',
        confidence: 75,
        severity: 'medium' as const,
        description: 'Bacterial infection of the urinary system causing pain and frequent urination'
      });
    }

    // If no specific conditions matched, provide more targeted assessment based on symptom type
    if (conditions.length === 0) {
      // Analyze symptom patterns to provide better guidance
      if (lowerSymptoms.includes('pain')) {
        conditions.push({
          name: 'Pain Syndrome',
          confidence: 60,
          severity: 'medium' as const,
          description: 'Pain symptoms require evaluation to determine underlying cause and appropriate treatment'
        });
      } else if (lowerSymptoms.includes('swelling') || lowerSymptoms.includes('inflammation')) {
        conditions.push({
          name: 'Inflammatory Condition',
          confidence: 65,
          severity: 'medium' as const,
          description: 'Swelling and inflammation may indicate infection, injury, or autoimmune response'
        });
      } else if (lowerSymptoms.includes('numbness') || lowerSymptoms.includes('tingling')) {
        conditions.push({
          name: 'Neurological Symptom',
          confidence: 70,
          severity: 'medium' as const,
          description: 'Numbness or tingling may indicate nerve compression, circulation problems, or neurological conditions'
        });
      } else {
        conditions.push({
          name: 'Symptom Evaluation Required',
          confidence: 50,
          severity: 'low' as const,
          description: 'Symptoms require comprehensive medical assessment by a healthcare professional'
        });
      }
    }

    // Determine recommendations based on risk level and specific conditions
    let recommendations = [
      'Consult a healthcare professional for proper diagnosis',
      'Monitor symptoms and note any changes',
      'Avoid self-medication without medical advice'
    ];

    if (riskLevel === 'emergency') {
      recommendations.unshift('Seek immediate medical attention - call emergency services if severe');
    } else if (riskLevel === 'high') {
      recommendations.unshift('Schedule urgent medical evaluation');
    }

    // Add condition-specific recommendations
    if (conditions.some(c => c.name.includes('Muscle'))) {
      recommendations.push('Stay hydrated and consider gentle stretching exercises');
    }
    if (conditions.some(c => c.name.includes('Headache'))) {
      recommendations.push('Rest in a quiet, dark room and avoid triggers');
    }
    if (conditions.some(c => c.name.includes('Stomach') || c.name.includes('Abdominal'))) {
      recommendations.push('Avoid spicy foods and consider bland diet');
    }

    return {
      possibleConditions: conditions,
      recommendations,
      riskLevel,
      nextSteps: riskLevel === 'emergency' 
        ? 'Seek immediate medical attention' 
        : 'Schedule an appointment with a healthcare provider for proper evaluation',
      requiresImmediateAttention,
      analysisNotes: 'Enhanced fallback analysis used - professional medical evaluation strongly recommended'
    };
  }
} 