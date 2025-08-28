export const mlConfig = {
  model: {
    name: 'MediCheck-ML-v1',
    version: '1.0.0',
    language: 'en',
    tokenizer: 'natural',
    lemmatizer: 'compromise',
  },
  confidenceThresholds: {
    emergency: 0.9,
    high: 0.75,
    medium: 0.5,
    low: 0.2
  },
  riskAssessment: {
    emergencySymptoms: [
      'chest pain', 'shortness of breath', 'severe abdominal pain', 'sudden numbness', 'confusion',
      'trouble speaking', 'vision problems', 'pain radiating to arm', 'loss of consciousness'
    ],
    highRiskSymptoms: [
      'high fever', 'difficulty breathing', 'severe headache', 'abdominal swelling',
      'pain that worsens with movement', 'cough with phlegm', 'cold sweat', 'lightheadedness', 'loss of appetite'
    ],
    mediumRiskSymptoms: [
      'moderate fever', 'persistent cough', 'fatigue', 'nausea', 'vomiting', 'diarrhea', 'dizziness',
      'sore throat', 'runny nose', 'congestion', 'rash', 'swelling'
    ],
    lowRiskSymptoms: [
      'mild fever', 'mild headache', 'sneezing', 'itchy eyes', 'post-nasal drip', 'mild fatigue'
    ]
  },
  analysis: {
    maxConditions: 3,
    minSymptomLength: 3,
    maxSymptomLength: 1000,
    enableSynonymMatching: true,
    enableLemmatization: true
  }
}; 