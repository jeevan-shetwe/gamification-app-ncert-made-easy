const { sequelize } = require('./src/config/sequelize');
const initModels = require('./src/database/models/init-models');

const models = initModels(sequelize);

async function syncDB() {
  try {
    await models.forum_questions.sync({ alter: true });
    await models.forum_replies.sync({ alter: true });
    console.log('Forum tables synced successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error syncing forum tables:', err);
    process.exit(1);
  }
}

syncDB();
