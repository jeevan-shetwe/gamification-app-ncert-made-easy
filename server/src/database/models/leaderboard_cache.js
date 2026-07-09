const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('leaderboard_cache', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    student_id: {
      type: DataTypes.BIGINT,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      },
      unique: "leaderboard_cache_ibfk_1"
    },
    daily_rank: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    weekly_rank: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    overall_rank: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    total_xp: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    total_coins: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    }
  }, {
    sequelize,
    tableName: 'leaderboard_cache',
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
        name: "student_id",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "student_id" },
        ]
      },
    ]
  });
};
