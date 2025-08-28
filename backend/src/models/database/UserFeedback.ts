import { Model, DataTypes, Sequelize, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';

export class UserFeedback extends Model<InferAttributes<UserFeedback>, InferCreationAttributes<UserFeedback>> {
  declare id: CreationOptional<string>;
  declare analysisId: string;
  declare helpful: boolean;
  declare comments: CreationOptional<string>;
  declare timestamp: CreationOptional<Date>;
}

export function initUserFeedback(sequelize: Sequelize) {
  UserFeedback.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      analysisId: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      helpful: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      comments: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      timestamp: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'user_feedback',
      timestamps: false,
    }
  );
} 