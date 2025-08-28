// Test script to verify OpenAI API connection
require('dotenv').config();
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function testOpenAI() {
  const API_KEY = process.env.OPENAI_API_KEY;
  
  console.log('🔍 Testing OpenAI API Configuration...');
  console.log('API Key configured:', API_KEY ? '✅ Yes' : '❌ No');
  
  if (!API_KEY) {
    console.log('❌ ERROR: No OpenAI API key found in .env file');
    console.log('Please add OPENAI_API_KEY=your_key_here to your .env file');
    return;
  }
  
  if (API_KEY === 'your_openai_api_key_here') {
    console.log('❌ ERROR: You need to replace the placeholder with your actual API key');
    return;
  }
  
  try {
    console.log('🔄 Testing API connection...');
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a medical AI assistant. Respond with "AI is working" if you receive this message.'
          },
          {
            role: 'user',
            content: 'Test message'
          }
        ],
        max_tokens: 50
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ OpenAI API is working!');
      console.log('Response:', data.choices[0]?.message?.content);
    } else {
      const errorData = await response.json();
      console.log('❌ API Error:', errorData);
    }
    
  } catch (error) {
    console.log('❌ Connection Error:', error.message);
  }
}

testOpenAI(); 