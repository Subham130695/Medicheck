import { Sequelize } from 'sequelize';
import { UserSession, initUserSession } from '../models/database/UserSession';
import { AnalysisRecord, initAnalysisRecord } from '../models/database/AnalysisRecord';
import { UserFeedback, initUserFeedback } from '../models/database/UserFeedback';

// SQLite for development, ready for Postgres
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './medicheck.sqlite',
  logging: false,
});

// Initialize models
initUserSession(sequelize);
initAnalysisRecord(sequelize);
initUserFeedback(sequelize);

// Sync models
export async function syncDatabase() {
  await sequelize.sync();
}

// CRUD and session helpers
export const db = {
  sequelize,
  UserSession,
  AnalysisRecord,
  UserFeedback,

  // Session helpers
  async createSession(sessionId: string) {
    return UserSession.create({ sessionId });
  },
  async getSession(sessionId: string) {
    return UserSession.findOne({ where: { sessionId } });
  },
  async updateSessionActivity(sessionId: string) {
    return UserSession.update({ lastActive: new Date() }, { where: { sessionId } });
  },

  // Analysis helpers
  async createAnalysis(record: {
    sessionId: string;
    symptoms: string;
    extractedSymptoms: object;
    results: object;
    timestamp?: Date;
  }) {
    return AnalysisRecord.create(record);
  },
  async getAnalysisHistory(sessionId: string) {
    return AnalysisRecord.findAll({ where: { sessionId }, order: [['timestamp', 'DESC']] });
  },

  // Feedback helpers
  async createFeedback(feedback: {
    analysisId: string;
    helpful: boolean;
    comments?: string;
    timestamp?: Date;
  }) {
    return UserFeedback.create(feedback);
  },
  async getFeedbackForAnalysis(analysisId: string) {
    return UserFeedback.findAll({ where: { analysisId } });
  },

  // Analytics
  async getUsageStats() {
    const sessionCount = await UserSession.count();
    const analysisCount = await AnalysisRecord.count();
    const feedbackCount = await UserFeedback.count();
    return { sessionCount, analysisCount, feedbackCount };
  },
}; 