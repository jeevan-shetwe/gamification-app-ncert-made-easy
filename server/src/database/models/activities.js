const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('activities', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    topic_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: 'topics',
        key: 'id'
      }
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    activity_type: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    xp_reward: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 10
    },
    coin_reward: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 5
    },
    difficulty: {
      type: DataTypes.ENUM('Easy','Medium','Hard'),
      allowNull: true,
      defaultValue: "Easy"
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 1
    }
  }, {
    sequelize,
    tableName: 'activities',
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
        name: "topic_id",
        using: "BTREE",
        fields: [
          { name: "topic_id" },
        ]
      },
    ]
  });
};
