import { useEffect, useState } from 'react';
import axios from 'axios';

const SESSION_KEY = 'medicheck_session_id';
const SESSION_EXPIRY_KEY = 'medicheck_session_expiry';
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export function useSession() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedId = localStorage.getItem(SESSION_KEY);
    const expiry = localStorage.getItem(SESSION_EXPIRY_KEY);
    const now = Date.now();
    if (storedId && expiry && now < Number(expiry)) {
      setSessionId(storedId);
      setLoading(false);
    } else {
      createSession();
    }
    // eslint-disable-next-line
  }, []);

  async function createSession() {
    try {
      setLoading(true);
      const res = await axios.post('/api/sessions');
      const newId = res.data.sessionId;
      setSessionId(newId);
      localStorage.setItem(SESSION_KEY, newId);
      localStorage.setItem(SESSION_EXPIRY_KEY, (Date.now() + SESSION_DURATION_MS).toString());
    } finally {
      setLoading(false);
    }
  }

  function expireSession() {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_EXPIRY_KEY);
    setSessionId(null);
  }

  return { sessionId, loading, expireSession };
} 