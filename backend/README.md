# MediCheck Backend API

A professional, scalable backend API for the MediCheck medical symptom checker application.

## Features

- **Express.js Server** with TypeScript
- **CORS enabled** for frontend connection
- **Security middleware** (Helmet, input validation)
- **Comprehensive error handling**
- **Health check endpoints**
- **Rule-based symptom analysis**
- **Scalable architecture** ready for ML integration

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
# Create .env file with the following content:
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## API Endpoints

### Health Check
```
GET /health
```
Returns server health status and uptime information.

### Analyze Symptoms
```
POST /api/analyze-symptoms
```

**Request Body:**
```json
{
  "symptoms": "fever, headache, fatigue",
  "age": 30,
  "gender": "male",
  "medicalHistory": ["diabetes", "hypertension"]
}
```

**Response:**
```json
{
  "success": true,
  "analysis": {
    "riskLevel": "MEDIUM",
    "confidence": 0.75,
    "conditions": [
      {
        "name": "Influenza (Flu)",
        "probability": 0.8,
        "description": "Viral infection affecting the respiratory system",
        "symptoms": ["fever", "headache", "fatigue"],
        "riskLevel": "MEDIUM",
        "recommendations": [
          "Rest and stay hydrated",
          "Take acetaminophen for fever"
        ]
      }
    ],
    "recommendations": [
      "Monitor symptoms and seek medical attention if they worsen",
      "Rest and stay hydrated",
      "Consider consulting a healthcare provider"
    ],
    "disclaimer": "This analysis is for informational purposes only...",
    "analysisId": "uuid-here",
    "timestamp": "2024-01-01T12:00:00.000Z",
    "symptoms": "fever, headache, fatigue"
  },
  "message": "Symptoms analyzed successfully"
}
```

## Risk Levels

- **LOW**: Minor conditions, self-care recommended
- **MEDIUM**: Moderate conditions, consider medical consultation
- **HIGH**: Serious conditions, seek medical attention
- **EMERGENCY**: Critical conditions, call 911 immediately

## Project Structure

```
src/
├── models/          # TypeScript interfaces and types
├── routes/          # Express route handlers
├── services/        # Business logic and analysis
├── data/           # Static data (conditions, symptoms)
├── server.ts       # Express server configuration
└── index.ts        # Application entry point
```

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests (to be implemented)

### Code Quality

The project uses:
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Strict TypeScript configuration

## Security Features

- **Input Validation**: All inputs are validated and sanitized
- **CORS Protection**: Configured for specific origins
- **Helmet**: Security headers middleware
- **Rate Limiting**: Ready for implementation
- **Error Handling**: Comprehensive error responses

## Scalability

The backend is designed to be scalable:

- **Modular Architecture**: Easy to add new features
- **Service Layer**: Business logic separated from routes
- **Data Models**: Structured for database integration
- **ML Ready**: Architecture supports machine learning integration

## Medical Disclaimer

⚠️ **Important**: This application is for informational purposes only and should not replace professional medical advice. Always consult with a qualified healthcare provider for proper diagnosis and treatment.

## License

ISC License 