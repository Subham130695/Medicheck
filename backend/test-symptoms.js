// Test script to verify symptom analysis
require('dotenv').config();
const { OpenAIService } = require('./src/services/ai/openaiService');

async function testSymptomAnalysis() {
  console.log('🧪 Testing Symptom Analysis...\n');
  
  const testSymptoms = [
    'stomach pain and liver pain',
    'chest pain and shortness of breath',
    'headache and fever',
    'joint pain and fatigue'
  ];
  
  for (const symptoms of testSymptoms) {
    console.log(`📋 Testing: "${symptoms}"`);
    
    try {
      // Try AI first
      const aiResult = await OpenAIService.analyzeSymptoms({ symptoms });
      console.log('✅ AI Analysis Result:');
      console.log(`   Risk Level: ${aiResult.riskLevel}`);
      console.log(`   Conditions: ${aiResult.possibleConditions.map(c => `${c.name} (${c.confidence}%)`).join(', ')}`);
      console.log(`   Source: AI`);
    } catch (aiError) {
      console.log('❌ AI failed, using fallback...');
      
      // Use fallback
      const fallbackResult = OpenAIService.getFallbackAnalysis(symptoms);
      console.log('✅ Fallback Analysis Result:');
      console.log(`   Risk Level: ${fallbackResult.riskLevel}`);
      console.log(`   Conditions: ${fallbackResult.possibleConditions.map(c => `${c.name} (${c.confidence}%)`).join(', ')}`);
      console.log(`   Source: Fallback`);
    }
    
    console.log(''); // Empty line for readability
  }
}

testSymptomAnalysis().catch(console.error); 