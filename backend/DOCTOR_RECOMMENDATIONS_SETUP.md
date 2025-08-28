# 🏥 Doctor Recommendations Feature Setup Guide

## Overview
The Doctor Recommendations feature allows users to find specialist doctors based on their diagnosed condition and location. It uses Google Places API to search for healthcare providers in the user's area.

## 🚀 Features
- **Disease to Specialist Mapping**: Automatically maps medical conditions to appropriate medical specialists
- **Location-based Search**: Finds doctors near the user's location
- **Advanced Filtering**: Filter by rating, distance, and availability
- **Fallback System**: Uses mock data when APIs are unavailable
- **Responsive UI**: Beautiful, mobile-friendly interface

## 🔑 Required API Keys

### 1. Google Places API
**Cost**: Free tier includes 200 requests/day, then $0.017 per request

**Setup Steps**:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Places API
   - Geocoding API
4. Create credentials (API Key)
5. Restrict the API key to:
   - Places API
   - Geocoding API
   - Your domain/IP for security

**Environment Variable**:
```bash
GOOGLE_PLACES_API_KEY=your_api_key_here
```

## 📁 Files Added

### Backend
- `src/services/doctorRecommendation.ts` - Core service for doctor recommendations
- `src/routes/doctors.ts` - API endpoints for doctor search
- Updated `src/server.ts` - Added doctor routes

### Frontend
- `src/components/DoctorRecommendations.tsx` - UI component for displaying doctors
- Updated `src/pages/Home.tsx` - Integrated doctor recommendations

## 🛠️ Installation & Setup

### 1. Install Dependencies
```bash
cd backend
npm install axios
```

### 2. Set Environment Variables
Create a `.env` file in the backend directory:
```bash
# Add this to your .env file
GOOGLE_PLACES_API_KEY=your_actual_api_key_here
```

### 3. Start the Backend
```bash
cd backend
npm run dev
```

### 4. Test the API
```bash
# Test doctor recommendations
curl "http://localhost:3001/api/doctors/recommendations?disease=diabetes&location=New%20York"

# Test specialist mapping
curl "http://localhost:3001/api/doctors/specialists/diabetes"
```

## 🔍 API Endpoints

### GET `/api/doctors/recommendations`
**Query Parameters**:
- `disease` (required): The medical condition
- `location` (required): City, zip code, or address
- `radius` (optional): Search radius in meters (default: 5000)
- `maxResults` (optional): Maximum number of results (default: 10)

**Example**:
```
GET /api/doctors/recommendations?disease=diabetes&location=New%20York&radius=10000&maxResults=15
```

### POST `/api/doctors/search`
**Body**:
```json
{
  "disease": "diabetes",
  "location": "New York",
  "radius": 10000,
  "maxResults": 15,
  "filters": {
    "minRating": 4,
    "maxDistance": 10,
    "specialization": "endocrinologist",
    "availability": "open"
  }
}
```

### GET `/api/doctors/specialists/:disease`
**Example**:
```
GET /api/doctors/specialists/diabetes
```

## 🎯 Disease to Specialist Mapping

The system automatically maps diseases to appropriate specialists:

| Disease Category | Specialists |
|------------------|-------------|
| Heart Disease | Cardiologist, Cardiac Surgeon |
| Diabetes | Endocrinologist, Diabetologist |
| Asthma | Pulmonologist, Allergist |
| Headache | Neurologist, Headache Specialist |
| Skin Issues | Dermatologist |
| Joint Pain | Orthopedist, Rheumatologist |
| Mental Health | Psychiatrist, Psychologist |
| Women's Health | Obstetrician, Gynecologist |

## 🧪 Testing Without API Key

If you don't have a Google Places API key, the system will automatically fall back to mock data. This allows you to:

1. Test the UI and functionality
2. Develop and debug the feature
3. Demo the application

Mock data includes:
- Sample doctor profiles
- Realistic ratings and distances
- Proper specialist mapping

## 🚨 Error Handling

The system includes comprehensive error handling:

- **API Failures**: Falls back to mock data
- **Invalid Locations**: Provides helpful error messages
- **Network Issues**: Graceful degradation
- **Rate Limiting**: Handles API quotas gracefully

## 📱 Frontend Integration

The doctor recommendations component is automatically integrated into the symptom analysis flow:

1. User describes symptoms
2. AI analyzes and provides diagnosis
3. User clicks "Find Specialist Doctors"
4. Component appears with location input
5. User enters location and searches
6. Results display with filtering options

## 🔧 Customization Options

### Add New Diseases
Edit `src/services/doctorRecommendation.ts`:
```typescript
private static readonly DISEASE_SPECIALIST_MAP = {
  // Add new mappings here
  'your_disease': ['Specialist1', 'Specialist2']
};
```

### Modify Search Radius
Change default radius in the service:
```typescript
const { disease, location, radius = 10000, maxResults = 10 } = params;
```

### Add New Filters
Extend the filters object in the frontend component:
```typescript
const [filters, setFilters] = useState({
  minRating: 0,
  maxDistance: 10,
  availability: 'all',
  // Add new filters here
  insurance: 'all'
});
```

## 🚀 Performance Optimization

- **Caching**: Consider implementing Redis for API responses
- **Rate Limiting**: Implement request throttling
- **CDN**: Use CDN for static assets
- **Lazy Loading**: Load doctor data on demand

## 🔒 Security Considerations

- **API Key Protection**: Never expose API keys in frontend code
- **Input Validation**: Sanitize all user inputs
- **Rate Limiting**: Prevent API abuse
- **HTTPS**: Always use HTTPS in production

## 📊 Monitoring & Analytics

Track usage with:
- API call counts
- Search success rates
- User engagement metrics
- Error rates and types

## 🆘 Troubleshooting

### Common Issues

1. **"No API key" error**
   - Check your `.env` file
   - Verify the environment variable name
   - Restart the server after adding the key

2. **"No results found"**
   - Verify the location format
   - Check if the disease has specialist mapping
   - Try different location formats (city, zip code, address)

3. **API quota exceeded**
   - Check your Google Cloud Console
   - Implement rate limiting
   - Use mock data for development

### Debug Mode
Enable debug logging by setting:
```bash
NODE_ENV=development
```

## 🎉 Success!

Once configured, users will be able to:
1. Get symptom analysis
2. Find relevant specialists
3. View doctor profiles with ratings
4. Filter by distance and availability
5. Access contact information and websites

The feature significantly enhances the user experience by providing actionable next steps after symptom analysis.
