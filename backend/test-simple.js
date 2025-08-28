// Simple test of the improved fallback analysis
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

console.log('Testing Improved Fallback Analysis\n');
console.log('================================\n');

async function testFallbackAnalysis() {
  for (const symptoms of testSymptoms) {
    console.log(`\n--- Testing: "${symptoms}" ---`);
    
    try {
      const fallbackResult = OpenAIService.getFallbackAnalysis(symptoms);
      console.log(`   Conditions: ${fallbackResult.possibleConditions.map(c => c.name).join(', ')}`);
      console.log(`   Risk Level: ${fallbackResult.riskLevel}`);
      console.log(`   Recommendations: ${fallbackResult.recommendations.join('; ')}`);
      console.log(`   Next Steps: ${fallbackResult.nextSteps}`);
      
    } catch (error) {
      console.log(`   Error: ${error.message}`);
    }
    
    console.log('\n' + '='.repeat(50));
  }
}

testFallbackAnalysis().catch(console.error);
