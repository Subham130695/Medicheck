import natural from 'natural';
import compromise from 'compromise';

// Common stop words (expand as needed)
const STOP_WORDS = [
  'i', 'have', 'been', 'having', 'the', 'a', 'an', 'and', 'with', 'for', 'to', 'of', 'in', 'on', 'at', 'by', 'is', 'it', 'that', 'this', 'my', 'me', 'am', 'are', 'was', 'were', 'be', 'as', 'from', 'but', 'or', 'so', 'if', 'then', 'than', 'just', 'about', 'over', 'under', 'out', 'up', 'down', 'off', 'not', 'no', 'yes', 'do', 'does', 'did', 'can', 'could', 'should', 'would', 'will', 'shall', 'may', 'might', 'must', 'you', 'your', 'yours', 'he', 'she', 'they', 'them', 'their', 'we', 'us', 'our', 'ours', 'his', 'her', 'its', 'who', 'whom', 'which', 'what', 'when', 'where', 'why', 'how'
];

// Common medical abbreviations
const ABBREVIATIONS: Record<string, string> = {
  'bp': 'blood pressure',
  'hr': 'heart rate',
  'sob': 'shortness of breath',
  'cp': 'chest pain',
  'n/v': 'nausea and vomiting',
  'ha': 'headache',
  'dm': 'diabetes',
  'htn': 'hypertension',
  'uti': 'urinary tract infection',
  'gi': 'gastrointestinal',
  'c/o': 'complains of',
  'hx': 'history',
  'dx': 'diagnosis',
  'rx': 'treatment',
  'sx': 'symptoms',
  'tx': 'therapy',
  'po': 'by mouth',
  'prn': 'as needed',
  'bid': 'twice daily',
  'tid': 'three times daily',
  'qid': 'four times daily',
  'qhs': 'at bedtime',
  'q4h': 'every 4 hours',
  'pr': 'per rectum',
  'im': 'intramuscular',
  'iv': 'intravenous',
  'od': 'right eye',
  'os': 'left eye',
  'ou': 'both eyes',
  'ad': 'right ear',
  'as': 'left ear',
  'au': 'both ears'
};

// Common misspellings (expand as needed)
const MISSPELLINGS: Record<string, string> = {
  'feaver': 'fever',
  'hedache': 'headache',
  'nausia': 'nausea',
  'vommiting': 'vomiting',
  'diarhea': 'diarrhea',
  'migren': 'migraine',
  'pnumonia': 'pneumonia',
  'covd': 'covid',
  'covid19': 'covid-19',
  'diabtes': 'diabetes',
  'hypertention': 'hypertension',
  'alergy': 'allergy',
  'asthama': 'asthma',
  'apendicitis': 'appendicitis',
  'photofobia': 'photophobia',
  'sensetivity': 'sensitivity'
};

export class TextProcessor {
  /**
   * Clean and normalize input text
   */
  static clean(text: string): string {
    let cleaned = text.toLowerCase();
    // Replace abbreviations
    Object.entries(ABBREVIATIONS).forEach(([abbr, full]) => {
      cleaned = cleaned.replace(new RegExp(`\\b${abbr}\\b`, 'g'), full);
    });
    // Correct misspellings
    Object.entries(MISSPELLINGS).forEach(([wrong, right]) => {
      cleaned = cleaned.replace(new RegExp(`\\b${wrong}\\b`, 'g'), right);
    });
    // Remove non-alphanumeric except spaces
    cleaned = cleaned.replace(/[^a-z0-9\s]/gi, ' ');
    // Remove extra spaces
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    return cleaned;
  }

  /**
   * Remove stop words from text
   */
  static removeStopWords(text: string): string {
    return text
      .split(' ')
      .filter(word => !STOP_WORDS.includes(word))
      .join(' ');
  }

  /**
   * Tokenize text into words
   */
  static tokenize(text: string): string[] {
    const tokenizer = new natural.WordTokenizer();
    return tokenizer.tokenize(this.clean(text));
  }

  /**
   * Lemmatize and extract base forms using compromise
   */
  static lemmatize(text: string): string[] {
    const doc = compromise(this.clean(text));
    return doc.terms().out('array');
  }

  /**
   * Extract key phrases (noun/adjective/verb phrases)
   */
  static extractKeyPhrases(text: string): string[] {
    const doc = compromise(this.clean(text));
    const nounPhrases = doc.nouns().out('array');
    const adjPhrases = doc.adjectives().out('array');
    const verbPhrases = doc.verbs().out('array');
    return Array.from(new Set([...nounPhrases, ...adjPhrases, ...verbPhrases]));
  }
} 