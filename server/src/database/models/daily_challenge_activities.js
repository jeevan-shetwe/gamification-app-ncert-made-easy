const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('daily_challenge_activities', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    challenge_id: {
      type: DataTypes.BIGINT,
      allowNull: true,
      references: {
        model: 'daily_challenges',
        key: 'id'
      }
    },
    activity_id: {
      type: DataTypes.BIGINT,
      allowNull: true,
      references: {
        model: 'activities',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'daily_challenge_activities',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "challenge_id",
        using: "BTREE",
        fields: [
          { name: "challenge_id" },
        ]
      },
      {
        name: "activity_id",
        using: "BTREE",
        fields: [
          { name: "activity_id" },
        ]
      },
    ]
  });
};
