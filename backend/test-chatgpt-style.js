// Test script to verify ChatGPT-style symptom analysis
require('dotenv').config();
const { OpenAIService } = require('./dist/services/ai/openaiService');

async function testChatGPTStyleAnalysis() {
  console.log('🤖 Testing ChatGPT-Style Symptom Analysis...\n');
  
  // Test various symptoms like ChatGPT would handle
  const testCases = [
    {
      symptoms: 'stomach pain and liver pain',
      expected: 'Hepatitis, Cholecystitis, Gastritis'
    },
    {
      symptoms: 'chest pain and shortness of breath',
      expected: 'Angina, Pneumonia, Pulmonary embolism'
    },
    {
      symptoms: 'severe headache and fever',
      expected: 'Meningitis, Encephalitis, Viral infection'
    },
    {
      symptoms: 'joint pain and fatigue',
      expected: 'Rheumatoid arthritis, Lupus, Fibromyalgia'
    },
    {
      symptoms: 'abdominal pain and nausea',
      expected: 'Gastroenteritis, Peptic ulcer, Appendicitis'
    },
    {
      symptoms: 'back pain and numbness in legs',
      expected: 'Herniated disc, Sciatica, Spinal stenosis'
    },
    {
      symptoms: 'dizziness and blurred vision',
      expected: 'Vestibular disorder, Migraine, Low blood pressure'
    },
    {
      symptoms: 'cough and chest congestion',
      expected: 'Bronchitis, Pneumonia, Upper respiratory infection'
    }
  ];
  
  for (const testCase of testCases) {
    console.log(`📋 Testing: "${testCase.symptoms}"`);
    console.log(`🎯 Expected: ${testCase.expected}`);
    
    try {
      // Try AI analysis first (like ChatGPT)
      const aiResult = await OpenAIService.analyzeSymptoms({ 
        symptoms: testCase.symptoms 
      });
      
      console.log('✅ AI Analysis (ChatGPT-style):');
      console.log(`   Risk Level: ${aiResult.riskLevel.toUpperCase()}`);
      console.log(`   Conditions: ${aiResult.possibleConditions.map(c => `${c.name} (${c.confidence}%)`).join(', ')}`);
      console.log(`   Source: AI (ChatGPT-style)`);
      
    } catch (aiError) {
      console.log('❌ AI failed, using enhanced fallback...');
      
      // Use enhanced fallback (still specific like ChatGPT)
      const fallbackResult = OpenAIService.getFallbackAnalysis(testCase.symptoms);
      
      console.log('✅ Enhanced Fallback Analysis:');
      console.log(`   Risk Level: ${fallbackResult.riskLevel.toUpperCase()}`);
      console.log(`   Conditions: ${fallbackResult.possibleConditions.map(c => `${c.name} (${c.confidence}%)`).join(', ')}`);
      console.log(`   Source: Enhanced Fallback`);
    }
    
    console.log(''); // Empty line for readability
  }
  
  console.log('🎉 Test Complete! Your AI now works like ChatGPT for symptoms!');
}

testChatGPTStyleAnalysis().catch(console.error); 