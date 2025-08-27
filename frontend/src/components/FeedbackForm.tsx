import React, { useState } from 'react';
import axios from 'axios';

interface FeedbackFormProps {
  analysisId: string;
  onSubmitted?: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ analysisId, onSubmitted }) => {
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (helpful === null) {
      setError('Please rate the usefulness.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await axios.post('/api/feedback', {
        analysisId,
        helpful,
        comments,
      });
      setSubmitted(true);
      onSubmitted?.();
    } catch (err) {
      setError('Failed to submit feedback.');
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-green-800 mb-2">Thank you for your feedback!</h3>
        <p className="text-green-700">Your input helps us improve MediCheck for everyone.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 max-w-lg mx-auto">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Was this analysis useful?</h3>
      <div className="flex gap-4 mb-4">
        <button
          type="button"
          className={`px-4 py-2 rounded border ${helpful === true ? 'bg-green-500 text-white border-green-600' : 'bg-gray-100 text-gray-700 border-gray-300'}`}
          onClick={() => setHelpful(true)}
          aria-pressed={helpful === true}
        >
          Yes
        </button>
        <button
          type="button"
          className={`px-4 py-2 rounded border ${helpful === false ? 'bg-red-500 text-white border-red-600' : 'bg-gray-100 text-gray-700 border-gray-300'}`}
          onClick={() => setHelpful(false)}
          aria-pressed={helpful === false}
        >
          No
        </button>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Comments or suggestions (optional)</label>
        <textarea
          value={comments}
          onChange={e => setComments(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
          rows={3}
          placeholder="How can we improve MediCheck?"
        />
      </div>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
};

export default FeedbackForm; 