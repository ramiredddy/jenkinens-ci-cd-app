const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL ||
    "postgres://postgres:postgres@localhost:5432/fullstackdb"
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

module.exports = { pool, initDb };