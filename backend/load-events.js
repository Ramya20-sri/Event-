const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function runSQL() {
    try {
        const pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            multipleStatements: true
        });

        const sql = fs.readFileSync(path.join(__dirname, '../database/setup.sql'), 'utf-8');
        await pool.query(sql);
        console.log('Database schema and events loaded successfully.');
        process.exit(0);
    } catch (err) {
        console.error('Error loading SQL:', err);
        process.exit(1);
    }
}
runSQL();
