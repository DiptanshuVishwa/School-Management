const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool(process.env.MYSQL_PUBLIC_URL);

// Test connection
pool.getConnection()
  .then((conn) => {
    console.log("✅ Connected to Railway MySQL");
    conn.release();
  })
  .catch((err) => {
    console.error("❌ DB Error:", err.message);
  });

module.exports = pool;