const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('daily_challenges', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    challenge_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    xp_reward: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 50
    },
    coin_reward: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 20
    }
  }, {
    sequelize,
    tableName: 'daily_challenges',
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
    ]
  });
};
