const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// Konfigurasi database dari environment variables
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Endpoint untuk mengecek koneksi database
app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() as waktu');
    res.send(`✅ Koneksi database berhasil! Waktu server DB: ${result.rows[0].waktu}`);
  } catch (err) {
    console.error(err);
    res.status(500).send('❌ Gagal terhubung ke database');
  }
});

// Endpoint untuk membuat tabel contoh
app.get('/setup', async (req, res) => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100)
      );
    `);
    res.send('✅ Tabel users berhasil dibuat');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(port, () => {
  console.log(`Aplikasi berjalan di http://localhost:${port}`);
});
