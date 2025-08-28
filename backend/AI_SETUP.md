# 🤖 AI Integration Setup Guide

## OpenAI API Configuration

To enable intelligent symptom analysis, you need to configure the OpenAI API:

### 1. Get OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in to your account
3. Create a new API key
4. Copy the API key

### 2. Configure Environment Variables
Create a `.env` file in the backend directory with:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Frontend URL for CORS
FRONTEND_URL=http://localhost:5173

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Database Configuration
DATABASE_URL=./medicheck.sqlite

# Security
JWT_SECRET=your_jwt_secret_here
SESSION_SECRET=your_session_secret_here
```

### 3. Install Dependencies
```bash
cd backend
npm install
```

### 4. Start the Backend Server
```bash
npm run dev
```

## How It Works

### AI-Powered Analysis
- **Primary**: Uses OpenAI GPT-4 for intelligent symptom analysis
- **Fallback**: Uses local rule-based analysis if AI is unavailable
- **Contextual Understanding**: AI understands symptom relationships and context

### Example Analysis
**Input**: "stomach pain and liver pain"
**AI Response**: 
- Gastrointestinal Issues (75% confidence)
- Hepatic Problems (70% confidence)
- Recommendations for medical evaluation

### Features
- ✅ Contextual symptom understanding
- ✅ Age and gender consideration
- ✅ Medical history integration
- ✅ Risk level assessment
- ✅ Evidence-based recommendations
- ✅ Emergency detection
- ✅ Fallback analysis

## Testing

1. Start both frontend and backend servers
2. Go to the Home page
3. Enter symptoms like "stomach pain and liver pain"
4. Click "Analyze Symptoms"
5. See AI-powered results with proper medical conditions

## Troubleshooting

### If AI Analysis Fails
- Check your OpenAI API key
- Verify internet connection
- Check API usage limits
- System will automatically fallback to local analysis

### Common Issues
- **CORS errors**: Ensure FRONTEND_URL is correct
- **API errors**: Check OpenAI API key and billing
- **Port conflicts**: Change PORT in .env if needed 