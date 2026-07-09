const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('student_wallet', {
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
      unique: "student_wallet_ibfk_1"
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
    },
    current_level: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 1
    },
    current_streak: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    longest_streak: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    purchased_themes: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: '[]' // Sequelize handles JSON differently, but a stringified array or JSON array works
    },
    active_theme: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: 'light'
    }
  }, {
    sequelize,
    tableName: 'student_wallet',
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
