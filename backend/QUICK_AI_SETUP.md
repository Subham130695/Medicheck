# 🚀 Quick AI Setup Guide

## **Problem**: You're getting "General Medical Evaluation Required" instead of AI analysis

## **Solution**: Follow these steps to enable AI

### **Step 1: Get OpenAI API Key**
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the API key (starts with `sk-`)

### **Step 2: Create .env File**
Create a file named `.env` in the `backend` folder with this content:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
OPENAI_API_KEY=sk-your_actual_api_key_here
DATABASE_URL=./medicheck.sqlite
JWT_SECRET=your_jwt_secret_here
SESSION_SECRET=your_session_secret_here
```

**Replace `sk-your_actual_api_key_here` with your real API key**

### **Step 3: Test AI Connection**
Run this command in the backend folder:
```bash
node test-ai.js
```

You should see: "✅ OpenAI API is working!"

### **Step 4: Restart Backend**
```bash
# Stop current backend (Ctrl+C)
npm run dev
```

### **Step 5: Test Symptoms**
Try these symptoms in your app:
- "stomach pain and liver pain"
- "chest pain and shortness of breath"
- "severe headache and fever"

**Expected Results**: Specific medical conditions like:
- Hepatitis, Cholecystitis, Gastritis
- Angina, Pneumonia, Pulmonary embolism
- Meningitis, Encephalitis, Viral infection

## **If Still Not Working**:

1. **Check API Key**: Make sure it's correct and starts with `sk-`
2. **Check Billing**: Ensure your OpenAI account has credits
3. **Check Internet**: Stable connection required
4. **Check .env File**: Must be in the `backend` folder

## **Common Issues**:
- ❌ "No API key found" → Add OPENAI_API_KEY to .env
- ❌ "Invalid API key" → Check your key is correct
- ❌ "Billing error" → Add credits to OpenAI account
- ❌ "Network error" → Check internet connection

## **Success Indicators**:
- ✅ "AI is working" message in test
- ✅ Specific disease names in results
- ✅ Confidence percentages shown
- ✅ No more "General Medical Evaluation Required" 