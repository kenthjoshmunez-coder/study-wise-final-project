require('dotenv').config();
const pool = require('./db');

async function checkBackend() {
  console.log('Checking backend configuration...\n');
  
  console.log('Environment Variables:');
  console.log('  DB_HOST:', process.env.DB_HOST || '127.0.0.1 (default)');
  console.log('  DB_USER:', process.env.DB_USER || 'root (default)');
  console.log('  DB_NAME:', process.env.DB_NAME || 'studywise (default)');
  console.log('  DB_PORT:', process.env.DB_PORT || '3306 (default)');
  console.log('  JWT_SECRET:', process.env.JWT_SECRET ? '✓ Set' : '✗ NOT SET');
  console.log('  PORT:', process.env.PORT || '5000 (default)');
  console.log('');
  
  console.log('Testing database connection...');
  try {
    const [rows] = await pool.execute('SELECT 1 as test');
    console.log('✓ Database connection successful\n');
    
    console.log('Checking database tables...');
    const [tables] = await pool.execute("SHOW TABLES");
    if (tables.length === 0) {
      console.log('✗ No tables found. Please run: mysql -u root -p < database/schema.sql');
    } else {
      console.log('✓ Found tables:', tables.map(t => Object.values(t)[0]).join(', '));
    }
    
    const [usersTable] = await pool.execute("SHOW TABLES LIKE 'users'");
    if (usersTable.length === 0) {
      console.log('\n⚠ Warning: users table not found');
    }
    
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('✗ Database connection failed:', err.message);
    console.error('\nPossible issues:');
    console.error('  1. MySQL is not running');
    console.error('  2. Database credentials in .env are incorrect');
    console.error('  3. Database "studywise" does not exist');
    await pool.end();
    process.exit(1);
  }
}

checkBackend();

