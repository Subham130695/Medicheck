import { Router, Request, Response } from 'express';
import { db } from '../services/database';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// POST /api/sessions - Create new session
// Commented out conflicting session route
// router.post('/sessions', async (req: Request, res: Response) => {
//   try {
//     const sessionId = uuidv4();
//     const session = await db.createSession(sessionId);
//     res.status(201).json({ sessionId: session.sessionId, createdAt: session.createdAt });
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to create session' });
//   }
// });

// GET /api/sessions/:id/history - Get analysis history
router.get('/sessions/:id/history', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: 'Session ID is required' });
    const history = await db.getAnalysisHistory(id);
    return res.json({ history });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// POST /api/analysis - Store analysis results
router.post('/analysis', async (req: Request, res: Response) => {
  try {
    const { sessionId, symptoms, extractedSymptoms, results } = req.body;
    if (!sessionId || !symptoms || !extractedSymptoms || !results) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const record = await db.createAnalysis({
      sessionId,
      symptoms,
      extractedSymptoms,
      results,
      timestamp: new Date(),
    });
    return res.status(201).json({ id: record.id, timestamp: record.timestamp });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to store analysis' });
  }
});

// POST /api/feedback - Submit user feedback
router.post('/feedback', async (req: Request, res: Response) => {
  try {
    const { analysisId, helpful, comments } = req.body;
    if (!analysisId || typeof helpful !== 'boolean') {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const feedback = await db.createFeedback({
      analysisId,
      helpful,
      comments,
      timestamp: new Date(),
    });
    return res.status(201).json({ id: feedback.id, timestamp: feedback.timestamp });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

// GET /api/analytics - Basic usage statistics
router.get('/analytics', async (req: Request, res: Response) => {
  try {
    const stats = await db.getUsageStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

export default router; 