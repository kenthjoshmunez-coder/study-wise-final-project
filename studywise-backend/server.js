const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const subjectsRoutes = require('./routes/subjects');
const tasksRoutes = require('./routes/tasks');
const activitiesRoutes = require('./routes/activities');
const pool = require('./db');

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
})); 
app.use(express.json());

async function testDatabaseConnection() {
  try {
    const [rows] = await pool.execute('SELECT 1 as test');
    console.log('✓ Database connection successful');
    
    const [tables] = await pool.execute("SHOW TABLES LIKE 'users'");
    if (tables.length === 0) {
      console.warn('⚠ Warning: Database tables not found. Please run database/schema.sql');
    } else {
      console.log('✓ Database tables found');
    }
  } catch (err) {
    console.error('✗ Database connection failed:', err.message);
    console.error('  Please check your .env file and ensure MySQL is running');
  }
}

testDatabaseConnection();

app.use('/api/auth', authRoutes);
app.use('/api/subjects', subjectsRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/activities', activitiesRoutes);

app.get('/', (req, res) => res.send('StudyWise backend running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Server listening on', PORT);
  if (!process.env.JWT_SECRET) {
    console.warn('⚠ Warning: JWT_SECRET is not set in .env file');
  }
});
