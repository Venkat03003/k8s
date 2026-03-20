const express = require('express');
const cors = require('cors');

const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 5000;

// Database Configuration
const pool = new Pool({
  user: process.env.POSTGRES_USER || 'postgres',
  host: process.env.DB_HOST || 'db',
  database: process.env.POSTGRES_DB || 'k8s_db',
  password: process.env.DB_PASSWORD, // From Secret
  port: 5432,
});

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Connected', 
    message: 'Backend is running correctly inside Kubernetes!',
    hostname: require('os').hostname()
  });
});

app.get('/api/db', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    res.json({ 
      status: 'Database Connected', 
      time: result.rows[0].now 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database connection failed', details: err.message });
  }
});

app.get('/', (req, res) => {
    res.send('Backend API Home');
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
