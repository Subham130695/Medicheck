const { AnalysisPipeline } = require('./dist/services/ml/analysisPipeline');
const { OpenAIService } = require('./dist/services/ai/openaiService');

// Test different symptoms to see if we get varied responses
const testSymptoms = [
  'muscle cramps',
  'headache and fever',
  'stomach pain and nausea',
  'chest pain and shortness of breath',
  'joint pain and fatigue',
  'rash and itching'
];

console.log('Testing Improved Symptom Analysis\n');
console.log('================================\n');

async function testAnalysis() {
  for (const symptoms of testSymptoms) {
    console.log(`\n--- Testing: "${symptoms}" ---`);
    
    try {
      // Test local ML analysis
      console.log('\n1. Local ML Analysis:');
      const localResult = AnalysisPipeline.analyze(symptoms);
      console.log(`   Conditions: ${localResult.possibleConditions.map(c => c.name).join(', ')}`);
      console.log(`   Risk Level: ${localResult.riskAssessment.riskLevel}`);
      console.log(`   Recommendations: ${localResult.recommendations.map(r => r.text).join('; ')}`);
      
      // Test fallback analysis
      console.log('\n2. Enhanced Fallback Analysis:');
      const fallbackResult = OpenAIService.getFallbackAnalysis(symptoms);
      console.log(`   Conditions: ${fallbackResult.possibleConditions.map(c => c.name).join(', ')}`);
      console.log(`   Risk Level: ${fallbackResult.riskLevel}`);
      console.log(`   Recommendations: ${fallbackResult.recommendations.join('; ')}`);
      
    } catch (error) {
      console.log(`   Error: ${error.message}`);
    }
    
    console.log('\n' + '='.repeat(50));
  }
}

testAnalysis().catch(console.error);
