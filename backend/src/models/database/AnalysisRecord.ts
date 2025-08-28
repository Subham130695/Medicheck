import { Model, DataTypes, Sequelize, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';

export class AnalysisRecord extends Model<InferAttributes<AnalysisRecord>, InferCreationAttributes<AnalysisRecord>> {
  declare id: CreationOptional<string>;
  declare sessionId: string;
  declare symptoms: string;
  declare extractedSymptoms: object;
  declare results: object;
  declare timestamp: CreationOptional<Date>;
}

export function initAnalysisRecord(sequelize: Sequelize) {
  AnalysisRecord.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      sessionId: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      symptoms: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      extractedSymptoms: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      results: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      timestamp: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'analysis_records',
      timestamps: false,
    }
  );
} 