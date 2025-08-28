// Symptom Severity Assessment
// NLP-based severity detection, keyword mapping, context-aware scoring

export function analyzeSeverity(symptomText: string): number {
  // TODO: Use NLP for real implementation
  // Simple keyword-based stub
  const severeKeywords = ['severe', 'intense', 'unbearable', 'emergency'];
  const moderateKeywords = ['moderate', 'persistent', 'ongoing'];
  const mildKeywords = ['mild', 'occasional', 'slight'];
  const text = symptomText.toLowerCase();
  if (severeKeywords.some(k => text.includes(k))) return 0.9;
  if (moderateKeywords.some(k => text.includes(k))) return 0.6;
  if (mildKeywords.some(k => text.includes(k))) return 0.3;
  return 0.5; // default/unknown
} 