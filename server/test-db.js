require('dotenv').config();
const mysql = require('mysql2/promise');

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'gamified_learning',
      port: process.env.DB_PORT || 3306,
    });

    console.log('Successfully connected to the database.');
    
    const [rows] = await connection.execute('SHOW TABLES');
    console.log('Tables in database:');
    if (rows.length === 0) {
      console.log('No tables found. The database is empty.');
    } else {
      console.log(rows);
    }
    
    await connection.end();
  } catch (error) {
    console.error('Failed to connect to the database or retrieve tables:');
    console.error(error.message);
  }
}

testConnection();
