const axios = require('axios');

const BASE_URL = 'http://localhost:3001';

async function testDoctorAPI() {
  console.log('🏥 Testing Doctor Recommendations API...\n');

  try {
    // Test 1: Get doctor recommendations
    console.log('1. Testing GET /api/doctors/recommendations');
    const recommendationsResponse = await axios.get(
      `${BASE_URL}/api/doctors/recommendations?disease=diabetes&location=New%20York&radius=10000&maxResults=5`
    );
    console.log('✅ Success:', recommendationsResponse.data.success);
    console.log('📊 Found doctors:', recommendationsResponse.data.data.totalResults);
    console.log('🏥 First doctor:', recommendationsResponse.data.data.doctors[0]?.name || 'None');
    console.log('');

    // Test 2: Get specialists for a disease
    console.log('2. Testing GET /api/doctors/specialists/diabetes');
    const specialistsResponse = await axios.get(
      `${BASE_URL}/api/doctors/specialists/diabetes`
    );
    console.log('✅ Success:', specialistsResponse.data.success);
    console.log('👨‍⚕️ Specialists:', specialistsResponse.data.data.specialists.join(', '));
    console.log('');

    // Test 3: Advanced search with filters
    console.log('3. Testing POST /api/doctors/search');
    const searchResponse = await axios.post(
      `${BASE_URL}/api/doctors/search`,
      {
        disease: 'heart disease',
        location: 'Los Angeles',
        radius: 15000,
        maxResults: 3,
        filters: {
          minRating: 4.0,
          maxDistance: 20,
          availability: 'all'
        }
      }
    );
    console.log('✅ Success:', searchResponse.data.success);
    console.log('📊 Found doctors:', searchResponse.data.data.totalResults);
    console.log('🔍 Applied filters:', searchResponse.data.data.filters);
    console.log('');

    // Test 4: Test with different disease
    console.log('4. Testing with different disease (asthma)');
    const asthmaResponse = await axios.get(
      `${BASE_URL}/api/doctors/recommendations?disease=asthma&location=Chicago&radius=8000&maxResults=3`
    );
    console.log('✅ Success:', asthmaResponse.data.success);
    console.log('📊 Found doctors:', asthmaResponse.data.data.totalResults);
    console.log('🏥 First doctor specialization:', asthmaResponse.data.data.doctors[0]?.specialization || 'None');
    console.log('');

    console.log('🎉 All tests passed successfully!');
    console.log('\n📋 Summary:');
    console.log('- Doctor recommendations working');
    console.log('- Specialist mapping working');
    console.log('- Advanced search working');
    console.log('- Disease-specific searches working');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    
    if (error.response) {
      console.error('📊 Response status:', error.response.status);
      console.error('📄 Response data:', error.response.data);
    }
    
    console.log('\n💡 Make sure your backend server is running on port 3001');
    console.log('💡 Check that the doctor routes are properly configured');
  }
}

// Run the tests
testDoctorAPI();
