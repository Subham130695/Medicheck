import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';

console.log('uuidv4 at top-level:', uuidv4);

const router = Router();

router.post('/sessions', (req, res) => {
  try {
    console.log('POST /api/sessions called');
    console.log('uuidv4:', uuidv4);
    const sessionId = uuidv4();
    res.json({ sessionId });
  } catch (err) {
    console.error('Error in /api/sessions:', err);
    const message = err instanceof Error ? err.message : String(err);
    res.status(500).json({ error: 'Internal Server Error', details: message });
  }
});

export default router; 