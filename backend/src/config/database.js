const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Sudesh1020@',
  database: process.env.DB_NAME || 'tododb',
  waitForConnections: true,
  connectionLimit: 20,
  queueLimit: 0
});

const connectDB = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('MySQL database connected successfully');

    const [rows] = await connection.query('SELECT NOW() AS now');
    console.log('Database time:', rows[0].now);

    connection.release();
  } catch (error) {
    console.error('MySQL connection failed:', error.message);
    throw error;
  }
};

process.on('SIGINT', async () => {
  console.log('\nGracefully shutting down...');
  await pool.end();
  console.log('MySQL connection pool closed');
  process.exit(0);
});

module.exports = { pool, connectDB };
