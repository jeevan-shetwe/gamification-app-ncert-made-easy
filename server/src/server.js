require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./config/sequelize');

const PORT = process.env.PORT || 8001;

// Start server
const startServer = async () => {
  try {
    // Authenticate database
    await sequelize.authenticate();
    console.log('Database connected successfully.');

    // Start Express listener
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start the server or connect to the database:', error);
    process.exit(1);
  }
};

startServer();
